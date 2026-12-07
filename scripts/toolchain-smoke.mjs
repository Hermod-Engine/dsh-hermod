#!/usr/bin/env node
/**
 * Cross-platform real-toolchain smoke test (M19-J).
 *
 * Exercises the parts of Hermod that unit tests deliberately skip when KiCad or
 * CadQuery is absent: KiCad STEP/BOM export through Thor's Python scripts and a
 * BRep STEP load through Magni, plus the Bundle doctor. The script itself is
 * platform-neutral so the same command runs on macOS during development and on
 * the Windows real-toolchain workflow.
 *
 * Usage:
 *   node scripts/toolchain-smoke.mjs [--workspace <dir>] [--out <file>] [--keep]
 *
 * Exit code 0 only when every mandatory step passed.
 */

import { spawnSync } from 'node:child_process'
import {
  cpSync,
  existsSync,
  mkdtempSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, isAbsolute, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { kicadCliCandidates } from './doctor.mjs'

const BUNDLE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SMOKE_VERSION = 'hermod-toolchain-smoke@0.1.0'

function parseArgs(argv) {
  const options = { keep: false }
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]
    if (arg === '--workspace') options.workspace = argv[++index]
    else if (arg === '--out') options.out = argv[++index]
    else if (arg === '--keep') options.keep = true
    else if (arg === '--help' || arg === '-h') options.help = true
    else throw new Error(`Unknown argument: ${arg}`)
  }
  return options
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    encoding: 'utf8',
    timeout: options.timeout ?? 300000,
    windowsHide: true,
    maxBuffer: 16 * 1024 * 1024,
    ...(options.input === undefined ? {} : { input: options.input }),
    env: { ...process.env, PYTHONIOENCODING: 'utf-8', PYTHONUTF8: '1' },
  })
  return {
    ok: result.error === undefined && result.status === 0,
    status: result.status,
    stdout: result.stdout ?? '',
    stderr: result.stderr ?? '',
    ...(result.error === undefined ? {} : { error: result.error }),
  }
}

/** Try Python candidates in a deterministic order and return the first that runs. */
function locatePython(workspace) {
  const candidates = []
  if (typeof process.env.HERMOD_PYTHON === 'string' && process.env.HERMOD_PYTHON !== '') {
    candidates.push(process.env.HERMOD_PYTHON)
  }
  candidates.push(
    process.platform === 'win32'
      ? join(workspace, 'dsh-hermod-magni', '.venv', 'Scripts', 'python.exe')
      : join(workspace, 'dsh-hermod-magni', '.venv', 'bin', 'python'),
  )
  candidates.push(...(process.platform === 'win32' ? ['python', 'py'] : ['python3', 'python']))
  for (const candidate of candidates) {
    if (isAbsolute(candidate) && !existsSync(candidate)) continue
    const probe = run(candidate, ['--version'], { timeout: 30000 })
    if (!probe.ok) continue
    const version = (probe.stdout || probe.stderr).trim()
    return { command: candidate, version }
  }
  return undefined
}

/** Resolve kicad-cli: explicit env, PATH, then platform install locations. */
function locateKicad() {
  const candidates = []
  if (typeof process.env.KICAD_CLI_PATH === 'string' && process.env.KICAD_CLI_PATH !== '') {
    candidates.push(process.env.KICAD_CLI_PATH)
  }
  candidates.push('kicad-cli', ...kicadCliCandidates(process.env))
  for (const candidate of candidates) {
    if (isAbsolute(candidate) && !existsSync(candidate)) continue
    const probe = run(candidate, ['--version'], { timeout: 30000 })
    if (!probe.ok) continue
    const version = (probe.stdout || probe.stderr).trim()
    return { command: candidate, version }
  }
  return undefined
}

/** Parse JSON printed by a script: whole stdout first, then the last JSON line. */
function lastJson(stdout) {
  const text = stdout.trim()
  if (text.startsWith('{')) {
    try {
      return JSON.parse(text)
    } catch {
      // Fall through to line scanning for scripts that log before the payload.
    }
  }
  const lines = text.split(/\r?\n/)
  for (let index = lines.length - 1; index >= 0; index -= 1) {
    const line = lines[index].trim()
    if (!line.startsWith('{')) continue
    try {
      return JSON.parse(line)
    } catch {
      // Keep scanning upwards; kicad-cli does not write to this stream.
    }
  }
  return undefined
}

function runScript(python, script, request) {
  const result = run(python.command, [script], { input: JSON.stringify(request) })
  const payload = lastJson(result.stdout)
  if (payload === undefined) {
    const detail = (result.stderr || result.stdout || result.error?.message || '').trim()
    throw new Error(`${script}: no JSON evidence (${detail.slice(-800)})`)
  }
  return payload
}

function main() {
  let options
  try {
    options = parseArgs(process.argv.slice(2))
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error))
    process.exitCode = 2
    return
  }
  if (options.help) {
    console.log('Usage: node scripts/toolchain-smoke.mjs [--workspace <dir>] [--out <file>] [--keep]')
    return
  }

  const workspace = resolve(options.workspace ?? join(BUNDLE_ROOT, '..'))
  const tempDir = mkdtempSync(join(tmpdir(), 'hermod-smoke-'))
  const steps = []
  const record = (name, passed, details) => {
    steps.push({ name, passed, details })
    console.log(`${passed ? 'PASS' : 'FAIL'}  ${name}`)
  }

  const python = locatePython(workspace)
  const kicad = locateKicad()
  record('probe', python !== undefined && kicad !== undefined, {
    node: process.version,
    python: python ?? null,
    kicad: kicad ?? null,
    cadquery: (() => {
      if (python === undefined) return null
      const probe = run(python.command, ['-c', 'import cadquery; print(cadquery.__version__)'], {
        timeout: 60000,
      })
      return probe.ok ? probe.stdout.trim() : { missing: (probe.stderr || '').trim().slice(-400) }
    })(),
  })

  if (python === undefined || kicad === undefined) {
    return finish(steps, options, workspace, tempDir, [
      'Python or kicad-cli is missing; real-toolchain smoke cannot run.',
    ])
  }

  const bundleExample = join(BUNDLE_ROOT, 'examples', 'hello-hermod')
  // Copy the example first: kicad-cli writes project-local settings next to the
  // board it reads, and the repository copy must stay pristine for packaging.
  const boardDir = join(tempDir, 'board')
  cpSync(join(bundleExample, 'board'), boardDir, { recursive: true })
  const board = join(boardDir, 'board.kicad_pcb')
  const schematic = join(boardDir, 'board.kicad_sch')
  const stepPath = join(tempDir, 'board.step')
  const bomPath = join(tempDir, 'board-bom.csv')

  try {
    const step = runScript(python, join(workspace, 'dsh-hermod-thor', 'scripts', 'export_step.py'), {
      projectPath: board,
      outputPath: stepPath,
      kicadCliPath: kicad.command,
    })
    const bytes = existsSync(stepPath) ? statSync(stepPath).size : 0
    record('thor.step', step.passed === true && bytes > 0, {
      tool: step.tool,
      library_version: step.library_version,
      bytes,
      errors: step.errors,
    })
  } catch (error) {
    record('thor.step', false, { error: String(error) })
  }

  try {
    const bom = runScript(python, join(workspace, 'dsh-hermod-thor', 'scripts', 'export_bom.py'), {
      projectPath: schematic,
      outputPath: bomPath,
      kicadCliPath: kicad.command,
    })
    record('thor.bom', bom.passed === true && (bom.details?.rowCount ?? 0) >= 1, {
      tool: bom.tool,
      rowCount: bom.details?.rowCount ?? 0,
      errors: bom.errors,
    })
  } catch (error) {
    record('thor.bom', false, { error: String(error) })
  }

  try {
    const geometry = runScript(
      python,
      join(workspace, 'dsh-hermod-magni', 'scripts', 'step_geometry.py'),
      { parts: [{ id: 'board', stepPath }] },
    )
    record(
      'magni.geometry',
      geometry.passed === true && typeof geometry.details?.cadquery_version === 'string',
      {
        tool: geometry.tool,
        library_version: geometry.library_version,
        cadquery_version: geometry.details?.cadquery_version ?? null,
        errors: geometry.errors,
      },
    )
  } catch (error) {
    record('magni.geometry', false, { error: String(error) })
  }

  try {
    const doctor = run(
      process.execPath,
      [
        join(BUNDLE_ROOT, 'scripts', 'doctor.mjs'),
        '--json',
        '--home',
        join(tempDir, 'dsh-home'),
        '--python',
        python.command,
      ],
      { timeout: 180000 },
    )
    const report = lastJson(doctor.stdout)
    record('bundle.doctor', report?.passed === true, {
      ready: report?.ready ?? null,
      counts: report?.counts ?? null,
      fixes: report?.fixes ?? [],
    })
  } catch (error) {
    record('bundle.doctor', false, { error: String(error) })
  }

  const keptNotes = []
  if (options.keep) keptNotes.push(`Temp artifacts kept at ${tempDir}`)
  return finish(steps, options, workspace, tempDir, keptNotes)
}

function finish(steps, options, workspace, tempDir, notes) {
  const summary = {
    tool: SMOKE_VERSION,
    generatedAt: new Date().toISOString(),
    platform: process.platform,
    arch: process.arch,
    node: process.version,
    workspace,
    steps,
    notes,
    passed: steps.every((step) => step.passed),
  }
  const text = JSON.stringify(summary, null, 2)
  if (options.out !== undefined) writeFileSync(options.out, `${text}\n`)
  console.log(text)
  process.exitCode = summary.passed ? 0 : 1
}

main()
