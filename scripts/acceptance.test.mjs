import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { ACCEPTANCE_VERSION, runAcceptance } from './acceptance.mjs'

function makeProject(manifest = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'hermod-acceptance-'))
  mkdirSync(join(dir, 'src'), { recursive: true })
  writeFileSync(join(dir, 'src', 'main.c'), 'int main(void) { return 0; }\n')
  writeFileSync(join(dir, 'src', 'board.c'), 'void board_init(void) {}\n')
  const project = {
    language: 'c',
    target: 'native',
    entry: 'src/main.c',
    sources: ['src/main.c', 'src/board.c'],
    ...manifest,
  }
  writeFileSync(join(dir, 'hermod.firmware.json'), JSON.stringify(project, null, 2))
  return dir
}

function writeJson(dir, name, value) {
  const path = join(dir, name)
  writeFileSync(path, JSON.stringify(value, null, 2))
  return path
}

const NOW = '2026-12-09T00:00:00.000Z'

test('a valid firmware project passes without build artifacts', () => {
  const dir = makeProject()
  const result = runAcceptance({ projectDir: dir, now: NOW })
  assert.equal(result.schema_version, ACCEPTANCE_VERSION)
  assert.equal(result.generatedAt, NOW)
  assert.equal(result.passed, true)
  assert.deepEqual(
    result.checks.map((entry) => entry.id),
    [
      'FIRMWARE_MANIFEST_SHAPE',
      'FIRMWARE_PATH_SAFE',
      'FIRMWARE_SOURCES_PRESENT',
    ],
  )
  assert.equal(result.warnings.length, 1)
  assert.deepEqual(result.artifacts, [])
})

test('missing manifest and sources are reported deterministically', () => {
  const empty = mkdtempSync(join(tmpdir(), 'hermod-acceptance-'))
  const missing = runAcceptance({ projectDir: empty, now: NOW })
  assert.equal(missing.passed, false)
  assert.equal(missing.errors[0].code, 'FIRMWARE_MANIFEST_MISSING')

  const dir = makeProject({ entry: '../escape.c', sources: ['../escape.c'] })
  const unsafe = runAcceptance({ projectDir: dir, now: NOW })
  assert.equal(unsafe.passed, false)
  const pathCheck = unsafe.checks.find((entry) => entry.id === 'FIRMWARE_PATH_SAFE')
  assert.equal(pathCheck?.passed, false)
  assert.ok(!unsafe.checks.some((entry) => entry.id === 'FIRMWARE_SOURCES_PRESENT'))

  const absent = makeProject({ sources: ['src/main.c', 'src/nope.c'] })
  const missingSource = runAcceptance({ projectDir: absent, now: NOW })
  assert.equal(missingSource.passed, false)
  assert.equal(
    missingSource.errors.find((entry) => entry.code === 'FIRMWARE_SOURCES_PRESENT')?.message,
    'missing: src/nope.c',
  )
})

test('verifies build artifacts and hashes them', () => {
  const dir = makeProject()
  mkdirSync(join(dir, '.pio', 'build', 'native'), { recursive: true })
  const artifact = join(dir, '.pio', 'build', 'native', 'program')
  writeFileSync(artifact, 'binary-bytes')
  const build = writeJson(dir, 'build.json', {
    passed: true,
    tool: 'brokkr_firmware_build',
    details: {
      artifacts: [{ name: 'program', path: artifact, bytes: 12 }],
    },
  })
  const result = runAcceptance({ projectDir: dir, buildResultPath: build, now: NOW })
  assert.equal(result.passed, true)
  assert.deepEqual(result.artifacts, [
    {
      name: 'program',
      path: artifact,
      bytes: 12,
      sha256: '71227a7f160afca3fb3c39f448735886dda7bd366252580c2222fb87d4bb4d85',
    },
  ])
})

test('failed builds and size mismatches block acceptance', () => {
  const dir = makeProject()
  const artifact = join(dir, 'program')
  writeFileSync(artifact, 'tiny')
  const failed = writeJson(dir, 'failed.json', { passed: false, tool: 'brokkr_firmware_build' })
  const failedResult = runAcceptance({
    projectDir: dir,
    buildResultPath: failed,
    now: NOW,
  })
  assert.equal(failedResult.passed, false)
  assert.equal(failedResult.errors[0].code, 'FIRMWARE_BUILD_PASSED')
  assert.equal(failedResult.errors[1].code, 'FIRMWARE_ARTIFACTS_PRESENT')

  const wrong = writeJson(dir, 'wrong.json', {
    passed: true,
    tool: 'brokkr_firmware_build',
    details: { artifacts: [{ name: 'program', path: artifact, bytes: 99 }] },
  })
  const wrongResult = runAcceptance({ projectDir: dir, buildResultPath: wrong, now: NOW })
  assert.equal(wrongResult.passed, false)
  const sizeCheck = wrongResult.errors.find((entry) => entry.code === 'FIRMWARE_ARTIFACT_PRESENT')
  assert.match(sizeCheck?.message ?? '', /size 4 bytes does not match declared 99/)

  const gone = writeJson(dir, 'gone.json', {
    passed: true,
    details: { artifacts: [{ name: 'program', path: join(dir, 'nope'), bytes: 1 }] },
  })
  const goneResult = runAcceptance({ projectDir: dir, buildResultPath: gone, now: NOW })
  assert.equal(goneResult.passed, false)
  assert.ok(goneResult.errors.some((entry) => entry.code === 'FIRMWARE_ARTIFACT_MISSING'))
})

test('pin checks must match and agree on the MCU reference', () => {
  const dir = makeProject({ mcuRef: 'U1', pins: [{ pin: '1', net: '3V3' }] })
  const good = writeJson(dir, 'check.json', {
    passed: true,
    pinCheck: { mcuRef: 'U1', declared: 1, matched: 1, mismatched: 0, missing: 0 },
  })
  const goodResult = runAcceptance({ projectDir: dir, checkResultPath: good, now: NOW })
  assert.equal(goodResult.passed, true)
  assert.ok(goodResult.checks.some((entry) => entry.id === 'FIRMWARE_PINS_MATCH'))

  const bad = writeJson(dir, 'bad.json', {
    passed: true,
    pinCheck: { mcuRef: 'U2', declared: 2, matched: 1, mismatched: 1, missing: 1 },
  })
  const badResult = runAcceptance({ projectDir: dir, checkResultPath: bad, now: NOW })
  assert.equal(badResult.passed, false)
  assert.ok(badResult.errors.some((entry) => entry.code === 'FIRMWARE_PINS_MATCH'))
  assert.ok(badResult.errors.some((entry) => entry.code === 'FIRMWARE_MCU_MISMATCH'))
})

test('verifies the frame protocol and native sample frame output', () => {
  const dir = makeProject({
    usb: { class: 'cdc', productName: 'USB Temperature Sensor' },
    i2cDevices: [
      { blockId: 'sensor-temperature', kind: 'temperature', address: 0x48 },
      { blockId: 'display', kind: 'display', address: 0x3c },
    ],
  })
  mkdirSync(join(dir, 'include'), { recursive: true })
  writeFileSync(
    join(dir, 'include', 'hermod_board.h'),
    '#define HERMOD_FRAME_PROTOCOL "hermod-frame@1"\n',
  )
  writeFileSync(
    join(dir, 'src', 'main.c'),
    'static void hermod_print_frame(void) {}\nprintf("HERMOD_FRAME v1 seq=%u\\n");\n',
  )
  const stdout = join(dir, 'stdout.txt')
  writeFileSync(
    stdout,
    [
      'tick 0',
      'HERMOD_FRAME v1 seq=0 usb=cdc product="USB Temperature Sensor" samples=temperature=24.00',
      'tick 1',
      'HERMOD_FRAME v1 seq=1 usb=cdc product="USB Temperature Sensor" samples=temperature=24.10',
      '',
    ].join('\n'),
  )
  const good = runAcceptance({ projectDir: dir, outputPath: stdout, now: NOW })
  assert.equal(good.passed, true)
  assert.ok(good.checks.some((entry) => entry.id === 'FIRMWARE_FRAME_PROTOCOL'))
  assert.ok(good.checks.some((entry) => entry.id === 'FIRMWARE_FRAMES_VALID'))
  assert.deepEqual(good.frames, {
    protocol: 'hermod-frame@1',
    count: 2,
    usb: 'cdc',
    product: 'USB Temperature Sensor',
    samples: ['temperature'],
  })

  writeFileSync(
    stdout,
    'HERMOD_FRAME v1 seq=1 usb=hid product="X" samples=temperature=bad;humidity=48.00\n',
  )
  const bad = runAcceptance({ projectDir: dir, outputPath: stdout, now: NOW })
  assert.equal(bad.passed, false)
  const frameError = bad.errors.find((entry) => entry.code === 'FIRMWARE_FRAMES_VALID')
  assert.match(frameError?.message ?? '', /seq 1 is not contiguous/)
  assert.match(frameError?.message ?? '', /usb hid != expected cdc/)

  writeFileSync(stdout, 'tick 0\nno frames here\n')
  const empty = runAcceptance({ projectDir: dir, outputPath: stdout, now: NOW })
  assert.equal(empty.passed, false)
  assert.match(
    empty.errors.find((entry) => entry.code === 'FIRMWARE_FRAMES_VALID')?.message ?? '',
    /no HERMOD_FRAME lines found/,
  )

  writeFileSync(join(dir, 'src', 'main.c'), 'int main(void) { return 0; }\n')
  const noProtocol = runAcceptance({ projectDir: dir, now: NOW })
  assert.equal(noProtocol.passed, false)
  assert.ok(noProtocol.errors.some((entry) => entry.code === 'FIRMWARE_FRAME_PROTOCOL'))
})
