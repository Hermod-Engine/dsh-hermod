import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, win32 } from 'node:path'
import { test } from 'node:test'
import {
  formatReport,
  kicadCliCandidates,
  parseSemver,
  platformioCandidates,
  runChecks,
} from './doctor.mjs'

function home() {
  const dir = mkdtempSync(join(tmpdir(), 'hermod-doctor-'))
  mkdirSync(join(dir, 'profiles', 'hermod'), { recursive: true })
  writeFileSync(
    join(dir, 'profiles', 'hermod', 'package.json'),
    JSON.stringify({ dependencies: { 'dsh-hermod': '^0.1.0' } }),
  )
  writeFileSync(
    join(dir, 'hermod-canvases.json'),
    JSON.stringify({ version: 1, canvases: [] }),
  )
  return dir
}

function runner(responses) {
  return (command, args) => {
    const output = responses(command, args)
    return output === undefined
      ? { ok: false, status: 127, stdout: '', stderr: 'not found' }
      : { ok: true, status: 0, stdout: `${output}\n`, stderr: '' }
  }
}

const healthyRunner = runner((command) => {
  if (command === 'dsh') return 'dsh/0.2.2-rc.5'
  if (command === 'kicad-cli') return '10.0.8'
  if (command === 'pio') return 'PlatformIO Core, version 6.2.0'
  if (command === 'python' || command === 'python3') return '2.8.0'
  return undefined
})

test('parseSemver keeps prerelease and raw version', () => {
  assert.deepEqual(parseSemver('dsh/0.2.2-rc.5'), {
    major: 0,
    minor: 2,
    patch: 2,
    prerelease: 'rc.5',
    raw: '0.2.2-rc.5',
  })
  assert.equal(parseSemver('no version'), undefined)
})

test('healthy machine is ready', () => {
  const dir = home()
  const report = runChecks({
    env: { DSH_HOME: dir },
    home: dir,
    cwd: dir,
    nodeVersion: '25.4.0',
    run: healthyRunner,
    statfs: () => ({ bavail: 100_000_000, bsize: 4096 }),
  })
  assert.equal(report.passed, true)
  assert.equal(report.ready, true)
  assert.equal(report.counts.fail, 0)
  assert.equal(report.counts.warn, 0)
  assert.ok(report.checks.some((entry) => entry.id === 'cadquery' && entry.status === 'pass'))
  assert.match(formatReport(report), /READY/)
})

test('missing toolchain warns but does not block the canvas', () => {
  const dir = home()
  const report = runChecks({
    env: { DSH_HOME: dir },
    home: dir,
    cwd: dir,
    nodeVersion: '25.4.0',
    run: () => ({ ok: false, status: 127, stderr: 'not found' }),
    statfs: () => ({ bavail: 100_000_000, bsize: 4096 }),
  })
  assert.equal(report.passed, true)
  assert.equal(report.ready, false)
  assert.deepEqual(
    report.checks.filter((entry) => entry.status === 'warn').map((entry) => entry.id).sort(),
    ['cadquery', 'dsh', 'kicad', 'platformio'],
  )
  assert.ok(report.fixes.some((entry) => entry.id === 'kicad'))
})

test('corrupt canvas store and Node below 24.9 are hard blockers', () => {
  const dir = home()
  writeFileSync(join(dir, 'hermod-canvases.json'), '{not json')
  const report = runChecks({
    env: { DSH_HOME: dir },
    home: dir,
    cwd: dir,
    nodeVersion: '22.23.5',
    run: healthyRunner,
    statfs: () => ({ bavail: 100_000_000, bsize: 4096 }),
  })
  assert.equal(report.passed, false)
  assert.deepEqual(
    report.checks.filter((entry) => entry.status === 'fail').map((entry) => entry.id).sort(),
    ['canvas-store', 'node'],
  )
  assert.match(formatReport(report), /BLOCKED/)
})

test('Windows install locations are probed after PATH', () => {
  const dir = home()
  const kicad = win32.join('C:\\Program Files', 'KiCad', '10.0', 'bin', 'kicad-cli.exe')
  const report = runChecks({
    env: { DSH_HOME: dir, ProgramFiles: 'C:\\Program Files' },
    home: dir,
    cwd: dir,
    nodeVersion: '25.4.0',
    platform: 'win32',
    run: runner((command) => {
      if (command === 'dsh') return 'dsh/0.2.2-rc.5'
      if (command === kicad) return '10.0.8'
      return undefined
    }),
    statfs: () => ({ bavail: 100_000_000, bsize: 4096 }),
  })
  const entry = report.checks.find((check) => check.id === 'kicad')
  assert.equal(entry.status, 'pass')
  assert.match(entry.detail, /kicad-cli\.exe/)
  assert.match(entry.detail, /10\.0\.8/)
})

test('platform fix hints use native venv and KiCad paths', () => {
  const dir = home()
  const report = runChecks({
    env: { DSH_HOME: dir },
    home: dir,
    cwd: dir,
    nodeVersion: '25.4.0',
    platform: 'win32',
    run: () => ({ ok: false, status: 127, stderr: 'not found' }),
    statfs: () => ({ bavail: 100_000_000, bsize: 4096 }),
  })
  const cadquery = report.checks.find((check) => check.id === 'cadquery')
  assert.match(cadquery.fix, /Scripts\\python\.exe/)
  const kicad = report.checks.find((check) => check.id === 'kicad')
  assert.match(kicad.fix, /KICAD_CLI_PATH/)
  const platformio = report.checks.find((check) => check.id === 'platformio')
  assert.match(platformio.fix, /pip install platformio/)
  assert.match(platformio.fix, /PLATFORMIO_PATH/)
})

test('candidate lists are platform-specific and deduplicated', () => {
  const linux = kicadCliCandidates({}, 'linux')
  assert.ok(linux.includes('/usr/bin/kicad-cli'))
  assert.equal(new Set(linux).size, linux.length)
  const windows = kicadCliCandidates({ ProgramFiles: 'C:\\Program Files' }, 'win32')
  assert.ok(windows.some((path) => path.toLowerCase().endsWith('kicad-cli.exe')))
  assert.ok(windows.some((path) => path.includes('KiCad')))

  const pioWin = platformioCandidates({ PLATFORMIO_PATH: 'C:\\pio\\pio.exe' }, 'win32', 'C:\\Users\\me')
  assert.equal(pioWin[0], 'C:\\pio\\pio.exe')
  assert.ok(pioWin.some((path) => path.endsWith('pio.exe')))
  const pioPosix = platformioCandidates({}, 'darwin', '/Users/me')
  assert.ok(pioPosix.includes('/opt/homebrew/bin/pio'))
  assert.ok(pioPosix.some((path) => path.endsWith('.platformio/penv/bin/pio')))
})

test('Node 24.9 is the minimum for the pinned DSH', () => {
  const dir = home()
  const base = {
    env: { DSH_HOME: dir },
    home: dir,
    cwd: dir,
    run: healthyRunner,
    statfs: () => ({ bavail: 100_000_000, bsize: 4096 }),
  }
  const below = runChecks({ ...base, nodeVersion: '24.8.0' })
  assert.equal(below.passed, false)
  assert.equal(below.checks.find((entry) => entry.id === 'node').status, 'fail')
  const atMinimum = runChecks({ ...base, nodeVersion: '24.9.0' })
  assert.equal(atMinimum.checks.find((entry) => entry.id === 'node').status, 'pass')
})

test('toolchain version drift warns with upgrade hints', () => {
  const dir = home()
  const report = runChecks({
    env: { DSH_HOME: dir },
    home: dir,
    cwd: dir,
    nodeVersion: '25.4.0',
    run: runner((command) => {
      if (command === 'dsh') return 'dsh/0.2.2-rc.5'
      if (command === 'kicad-cli') return '9.0.4'
      if (command === 'pio') return 'PlatformIO Core, version 5.2.0'
      if (command === 'python' || command === 'python3') return '2.6.0'
      return undefined
    }),
    statfs: () => ({ bavail: 100_000_000, bsize: 4096 }),
  })
  assert.equal(report.passed, true)
  assert.equal(report.ready, false)
  const kicad = report.checks.find((entry) => entry.id === 'kicad')
  const cadquery = report.checks.find((entry) => entry.id === 'cadquery')
  const platformio = report.checks.find((entry) => entry.id === 'platformio')
  assert.equal(kicad.status, 'warn')
  assert.match(kicad.fix, /10\.0\.8/)
  assert.equal(cadquery.status, 'warn')
  assert.match(cadquery.fix, /cadquery==2\.8\.0/)
  assert.equal(platformio.status, 'warn')
  assert.match(platformio.fix, /platformio/)
})
