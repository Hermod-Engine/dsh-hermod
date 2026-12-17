/**
 * Deterministic firmware acceptance check for cold-start and CI.
 *
 * Verifies the firmware manifest, and — when provided — a Brokkr build result
 * and a Heimdall firmware-check report, so a built artifact and its declared
 * pins can be compared without a DSH process. No network, no execution.
 *
 *   node scripts/acceptance.mjs --project <dir>
 *       [--build-result build.json] [--check-result check.json]
 *       [--output program-stdout.txt] [--json] [--out acceptance.json]
 */

import { createHash } from 'node:crypto'
import {
  existsSync,
  readFileSync,
  realpathSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { isAbsolute, join, relative, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

export const ACCEPTANCE_VERSION = 'hermod-acceptance@0.2.0'
export const FRAME_PROTOCOL = 'hermod-frame@1'
const FRAME_LINE = /^HERMOD_FRAME v1 seq=(\d+) usb=([a-z]+) product="([^"]*)" samples=(.*)$/
const NUMBER_TEXT = /^-?\d+(\.\d+)?$/

function parseFrames(text) {
  const raw = []
  const issues = []
  for (const [index, line] of text.split(/\r?\n/).entries()) {
    if (!line.startsWith('HERMOD_FRAME ')) continue
    const match = FRAME_LINE.exec(line)
    if (match === null) {
      issues.push(`line ${index + 1}: malformed frame line`)
      continue
    }
    const samples = match[4] === '' ? [] : match[4].split(';')
    raw.push({
      seq: Number(match[1]),
      usb: match[2],
      product: match[3],
      samples,
    })
  }
  return { raw, issues }
}

function validateFrames(raw, manifest) {
  const issues = []
  if (raw.length === 0) {
    issues.push('no HERMOD_FRAME lines found')
    return issues
  }
  const usbInfo = isRecord(manifest) && isRecord(manifest.usb) ? manifest.usb : undefined
  const expectedUsb = typeof usbInfo?.class === 'string' ? usbInfo.class : 'none'
  const expectedProduct =
    typeof usbInfo?.productName === 'string' ? usbInfo.productName : ''
  const deviceKinds =
    isRecord(manifest) && Array.isArray(manifest.i2cDevices)
      ? manifest.i2cDevices
          .filter((device) => isRecord(device) && typeof device.kind === 'string')
          .map((device) => String(device.kind))
          .filter((kind) => kind !== 'display')
      : []
  for (const [index, frame] of raw.entries()) {
    if (frame.seq !== index) {
      issues.push(`frame ${index}: seq ${frame.seq} is not contiguous from 0`)
    }
    if (frame.usb !== expectedUsb) {
      issues.push(`frame ${frame.seq}: usb ${frame.usb} != expected ${expectedUsb}`)
    }
    if (frame.product !== expectedProduct) {
      issues.push(
        `frame ${frame.seq}: product "${frame.product}" != expected "${expectedProduct}"`,
      )
    }
    const keys = []
    for (const entry of frame.samples) {
      const pair = /^([a-z0-9_-]+)=(-?\d+(?:\.\d+)?)$/.exec(entry)
      if (pair === null) {
        issues.push(`frame ${frame.seq}: malformed sample ${entry}`)
        continue
      }
      keys.push(pair[1])
    }
    if (keys.join(',') !== deviceKinds.join(',')) {
      issues.push(
        `frame ${frame.seq}: sample keys [${keys.join(',')}] != [${deviceKinds.join(',')}]`,
      )
    }
  }
  return issues
}

function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'))
}

/** Relative, non-escaping manifest path check shared with firmware.check. */
export function isSafeRelativePath(value) {
  if (typeof value !== 'string' || value.trim() === '') return false
  if (isAbsolute(value) || value.includes('..')) return false
  return !value.startsWith('~')
}

function sha256(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex')
}

/**
 * Run the acceptance check.
 * @param {{projectDir: string, buildResultPath?: string, checkResultPath?: string, now?: string}} options
 */
export function runAcceptance(options) {
  const projectDir = resolve(options.projectDir)
  const now = options.now ?? new Date().toISOString()
  const checks = []
  const warnings = []
  const artifacts = []
  const errors = []

  const check = (id, passed, detail) => {
    checks.push({ id, passed, detail })
    if (!passed) errors.push({ code: id, message: detail })
    return passed
  }

  const manifestPath = join(projectDir, 'hermod.firmware.json')
  let manifest
  if (existsSync(manifestPath)) {
    try {
      manifest = readJson(manifestPath)
    } catch (error) {
      check(
        'FIRMWARE_MANIFEST_INVALID',
        false,
        `${manifestPath} is not valid JSON: ${error instanceof Error ? error.message : String(error)}`,
      )
    }
  } else {
    check('FIRMWARE_MANIFEST_MISSING', false, `${manifestPath} is missing.`)
  }

  if (manifest !== undefined) {
    const shape =
      isRecord(manifest) &&
      typeof manifest.language === 'string' &&
      manifest.language.trim() !== '' &&
      typeof manifest.target === 'string' &&
      manifest.target.trim() !== '' &&
      typeof manifest.entry === 'string' &&
      Array.isArray(manifest.sources) &&
      manifest.sources.every((source) => typeof source === 'string')
    check(
      'FIRMWARE_MANIFEST_SHAPE',
      shape,
      shape
        ? `${manifest.language} / ${manifest.target} · ${manifest.sources.length} sources`
        : 'manifest needs language, target, entry and sources[].',
    )

    if (shape) {
      const paths = [manifest.entry, ...manifest.sources]
      const unsafe = paths.filter((entry) => !isSafeRelativePath(entry))
      const safe = check(
        'FIRMWARE_PATH_SAFE',
        unsafe.length === 0,
        unsafe.length === 0
          ? 'entry and sources are relative paths.'
          : `unsafe paths: ${unsafe.join(', ')}`,
      )
      if (safe) {
        const missing = [...new Set(paths)].filter(
          (entry) => !existsSync(join(projectDir, entry)),
        )
        check(
          'FIRMWARE_SOURCES_PRESENT',
          missing.length === 0,
          missing.length === 0
            ? `${new Set(paths).size} files present.`
            : `missing: ${missing.join(', ')}`,
        )
      }
    }
  }

  if (isRecord(manifest) && Array.isArray(manifest.i2cDevices) && manifest.i2cDevices.length > 0) {
    const headerPath = join(projectDir, 'include', 'hermod_board.h')
    const source =
      typeof manifest.entry === 'string' && isSafeRelativePath(manifest.entry)
        ? join(projectDir, manifest.entry)
        : undefined
    const headerText = existsSync(headerPath) ? readFileSync(headerPath, 'utf8') : ''
    const sourceText =
      source !== undefined && existsSync(source) ? readFileSync(source, 'utf8') : ''
    const headerOk = headerText.includes(`#define HERMOD_FRAME_PROTOCOL "${FRAME_PROTOCOL}"`)
    const sourceOk =
      sourceText.includes('HERMOD_FRAME v1') && sourceText.includes('hermod_print_frame')
    const ok = headerOk && sourceOk
    const missing = [
      ...(headerOk ? [] : ['header HERMOD_FRAME_PROTOCOL']),
      ...(sourceOk ? [] : ['source hermod_print_frame']),
    ]
    check(
      'FIRMWARE_FRAME_PROTOCOL',
      ok,
      ok
        ? `${FRAME_PROTOCOL} declared in header and emitted by entry source.`
        : `missing frame protocol pieces: ${missing.join(', ')}.`,
    )
  }

  if (options.buildResultPath !== undefined) {
    let build
    try {
      build = readJson(resolve(options.buildResultPath))
    } catch (error) {
      check(
        'BUILD_RESULT_INVALID',
        false,
        `cannot read build result: ${error instanceof Error ? error.message : String(error)}`,
      )
    }
    if (build !== undefined) {
      const passed = isRecord(build) && build.passed === true
      check(
        'FIRMWARE_BUILD_PASSED',
        passed,
        passed
          ? `build tool ${String(build.tool ?? 'unknown')} passed.`
          : `build result is not passed (${String(build?.tool ?? 'unknown')}).`,
      )
      const list = isRecord(build?.details) && Array.isArray(build.details.artifacts)
        ? build.details.artifacts
        : []
      check(
        'FIRMWARE_ARTIFACTS_PRESENT',
        list.length > 0,
        list.length === 0 ? 'build result lists no artifacts.' : `${list.length} artifacts declared.`,
      )
      for (const artifact of list) {
        if (!isRecord(artifact) || typeof artifact.path !== 'string') {
          check('FIRMWARE_ARTIFACT_INVALID', false, 'artifact entry has no path.')
          continue
        }
        const artifactPath = isAbsolute(artifact.path)
          ? artifact.path
          : join(projectDir, artifact.path)
        if (!existsSync(artifactPath)) {
          check(
            'FIRMWARE_ARTIFACT_MISSING',
            false,
            `${String(artifact.name ?? 'artifact')} not found at ${artifactPath}.`,
          )
          continue
        }
        const size = statSync(artifactPath).size
        const expected = typeof artifact.bytes === 'number' ? artifact.bytes : undefined
        const sizeOk = size > 0 && (expected === undefined || expected === size)
        check(
          'FIRMWARE_ARTIFACT_PRESENT',
          sizeOk,
          sizeOk
            ? `${String(artifact.name ?? 'artifact')} (${size} bytes) at ${artifactPath}.`
            : `${String(artifact.name ?? 'artifact')} size ${size} bytes${
                expected === undefined ? '' : ` does not match declared ${expected}`
              }.`,
        )
        artifacts.push({
          name: String(artifact.name ?? relative(projectDir, artifactPath)),
          path: artifactPath,
          bytes: size,
          sha256: sha256(artifactPath),
        })
      }
    }
  } else {
    warnings.push('no build result supplied; artifact checks skipped.')
  }

  if (options.checkResultPath !== undefined) {
    let report
    try {
      report = readJson(resolve(options.checkResultPath))
    } catch (error) {
      check(
        'CHECK_RESULT_INVALID',
        false,
        `cannot read check result: ${error instanceof Error ? error.message : String(error)}`,
      )
    }
    if (report !== undefined) {
      check(
        'FIRMWARE_CHECK_PASSED',
        isRecord(report) && report.passed === true,
        isRecord(report) && report.passed === true
          ? 'firmware manifest check passed.'
          : 'firmware check did not pass.',
      )
      const pinCheck = isRecord(report) ? report.pinCheck : undefined
      if (isRecord(pinCheck)) {
        const mismatched = typeof pinCheck.mismatched === 'number' ? pinCheck.mismatched : 0
        const missing = typeof pinCheck.missing === 'number' ? pinCheck.missing : 0
        check(
          'FIRMWARE_PINS_MATCH',
          mismatched === 0 && missing === 0,
          mismatched === 0 && missing === 0
            ? `pins ${String(pinCheck.matched ?? 0)}/${String(pinCheck.declared ?? 0)} matched.`
            : `${mismatched} pin nets mismatched, ${missing} pins missing.`,
        )
        const declaredMcu = isRecord(manifest) ? manifest.mcuRef : undefined
        if (
          typeof declaredMcu === 'string' &&
          typeof pinCheck.mcuRef === 'string' &&
          declaredMcu !== pinCheck.mcuRef
        ) {
          check(
            'FIRMWARE_MCU_MISMATCH',
            false,
            `manifest mcuRef ${declaredMcu} != check mcuRef ${pinCheck.mcuRef}.`,
          )
        }
      } else if (isRecord(manifest) && Array.isArray(manifest.pins) && manifest.pins.length > 0) {
        warnings.push('manifest declares pins but the check result has no pinCheck.')
      }
    }
  } else if (isRecord(manifest) && Array.isArray(manifest.pins) && manifest.pins.length > 0) {
    warnings.push('manifest declares pins; pass --check-result to verify them.')
  }

  let frameSummary
  if (options.outputPath !== undefined) {
    let outputText
    try {
      outputText = readFileSync(resolve(options.outputPath), 'utf8')
    } catch (error) {
      check(
        'FIRMWARE_OUTPUT_MISSING',
        false,
        `cannot read program output: ${error instanceof Error ? error.message : String(error)}`,
      )
    }
    if (outputText !== undefined) {
      const parsed = parseFrames(outputText)
      const issues = [...parsed.issues, ...validateFrames(parsed.raw, manifest)]
      const ok = issues.length === 0
      check(
        'FIRMWARE_FRAMES_VALID',
        ok,
        ok
          ? `${parsed.raw.length} frame(s) seq 0..${parsed.raw.length - 1} follow ${FRAME_PROTOCOL}.`
          : issues.slice(0, 3).join('; ') +
              (issues.length > 3 ? ` (+${issues.length - 3} more)` : ''),
      )
      if (ok) {
        frameSummary = {
          protocol: FRAME_PROTOCOL,
          count: parsed.raw.length,
          usb: parsed.raw[0].usb,
          product: parsed.raw[0].product,
          samples: parsed.raw[0].samples.map((entry) => entry.split('=')[0]),
        }
      }
    }
  } else if (isRecord(manifest) && Array.isArray(manifest.i2cDevices) && manifest.i2cDevices.length > 0) {
    warnings.push('manifest declares I2C devices; pass --output <captured stdout> to verify frames.')
  }

  return {
    schema_version: ACCEPTANCE_VERSION,
    generatedAt: now,
    projectDir,
    passed: errors.length === 0,
    checks,
    warnings,
    artifacts,
    ...(frameSummary === undefined ? {} : { frames: frameSummary }),
    errors,
  }
}

function parseArgs(argv) {
  const options = { json: false }
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]
    if (arg === '--project') options.project = argv[++index]
    else if (arg === '--build-result') options.build = argv[++index]
    else if (arg === '--check-result') options.check = argv[++index]
    else if (arg === '--output') options.output = argv[++index]
    else if (arg === '--out') options.out = argv[++index]
    else if (arg === '--json') options.json = true
  }
  return options
}

if (
  process.argv[1] !== undefined &&
  pathToFileURL(realpathSync(resolve(process.argv[1]))).href === import.meta.url
) {
  const options = parseArgs(process.argv.slice(2))
  if (options.project === undefined) {
    console.error(
      'Usage: node scripts/acceptance.mjs --project <dir> [--build-result json] [--check-result json] [--output stdout.txt] [--json] [--out file]',
    )
    process.exit(2)
  }
  const result = runAcceptance({
    projectDir: options.project,
    ...(options.build === undefined ? {} : { buildResultPath: options.build }),
    ...(options.check === undefined ? {} : { checkResultPath: options.check }),
    ...(options.output === undefined ? {} : { outputPath: options.output }),
  })
  if (options.out !== undefined) {
    writeFileSync(options.out, `${JSON.stringify(result, null, 2)}\n`)
  }
  if (options.json) {
    console.log(JSON.stringify(result, null, 2))
  } else {
    for (const entry of result.checks) {
      console.log(`${entry.passed ? 'PASS' : 'FAIL'} ${entry.id}: ${entry.detail}`)
    }
    for (const warning of result.warnings) console.log(`WARN ${warning}`)
    console.log(result.passed ? 'acceptance: PASS' : 'acceptance: FAIL')
  }
  process.exit(result.passed ? 0 : 1)
}
