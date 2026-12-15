#!/usr/bin/env node
/**
 * Hermod preflight doctor.
 *
 * Cold-start testers run this before installing the bundle. It only inspects
 * the local machine: it never installs packages, never starts DSH, and never
 * uploads anything. Missing toolchain pieces are warnings with a copy-paste
 * fix; only hard blockers (old Node, unwritable DSH_HOME, corrupt canvas store)
 * fail the report.
 *
 * Usage:
 *   node scripts/doctor.mjs [--json] [--home <dir>] [--python <path>]
 */

import { spawnSync } from 'node:child_process'
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  statfsSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import { homedir } from 'node:os'
import { dirname, isAbsolute, join, posix, resolve, win32 } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

export const DOCTOR_VERSION = 'hermod-doctor@0.1.0'
export const EXPECTED_DSH = '0.2.2-rc.5'
export const EXPECTED_KICAD = '10.0.8'
export const EXPECTED_CADQUERY = '2.8.0'
export const MIN_PLATFORMIO_MAJOR = 6
export const MIN_NODE_MAJOR = 24
export const MIN_NODE_MINOR = 9
const MIN_FREE_BYTES = 2 * 1024 * 1024 * 1024
const HARD_MIN_FREE_BYTES = 500 * 1024 * 1024

/** Parse the first semantic version in a command's output. */
export function parseSemver(text) {
  const match = /(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?/.exec(String(text))
  if (!match) return undefined
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
    prerelease: match[4],
    raw: match[0],
  }
}

function compareTo(base, other) {
  for (const key of ['major', 'minor', 'patch']) {
    if (base[key] !== other[key]) return base[key] - other[key]
  }
  return 0
}

function defaultRunner(command, args, timeout = 15000) {
  const result = spawnSync(command, args, {
    encoding: 'utf8',
    timeout,
    env: process.env,
  })
  return {
    ok: result.error === undefined && result.status === 0,
    status: result.status,
    stdout: result.stdout ?? '',
    stderr: result.stderr ?? '',
    error: result.error === undefined ? undefined : result.error.message,
  }
}

function check(id, status, label, detail, fix) {
  return {
    id,
    status,
    label,
    detail,
    ...(fix === undefined ? {} : { fix }),
  }
}

function writeProbe(home) {
  mkdirSync(home, { recursive: true })
  const probe = join(home, '.hermod-doctor-probe')
  writeFileSync(probe, `${Date.now()}\n`, 'utf8')
  unlinkSync(probe)
}

/** Inspect a profile directory for an installed Hermod bundle. */
function findHermodProfile(home) {
  const profiles = join(home, 'profiles')
  if (!existsSync(profiles)) return undefined
  let entries
  try {
    entries = readdirSync(profiles, { withFileTypes: true })
  } catch {
    return undefined
  }
  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    const manifestPath = join(profiles, entry.name, 'package.json')
    if (!existsSync(manifestPath)) continue
    try {
      const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'))
      const deps = { ...(manifest.dependencies ?? {}), ...(manifest.devDependencies ?? {}) }
      if (typeof deps['dsh-hermod'] === 'string') return manifestPath
    } catch {
      // An unreadable profile manifest is not a doctor failure; the DSH CLI
      // reports it with more context than this script can.
    }
  }
  return undefined
}

function canvasStoreCheck(path) {
  if (!existsSync(path)) {
    return check(
      'canvas-store',
      'info',
      '画布存储',
      `${path} 尚未创建，首次启动 DSH 后会生成。`,
    )
  }
  try {
    const raw = JSON.parse(readFileSync(path, 'utf8'))
    if (typeof raw !== 'object' || raw === null || !Array.isArray(raw.canvases)) {
      return check(
        'canvas-store',
        'fail',
        '画布存储',
        `${path} 不是 {version, canvases[]} 结构。`,
        `先备份该文件，再移动到 ${path}.corrupt 后重启 DSH。`,
      )
    }
    const backup = existsSync(`${path}.bak`) ? '，存在上一版备份 .bak' : ''
    return check(
      'canvas-store',
      'pass',
      '画布存储',
      `${raw.canvases.length} 个画布${backup}。`,
    )
  } catch (error) {
    return check(
      'canvas-store',
      'fail',
      '画布存储',
      `${path} 无法解析：${error instanceof Error ? error.message : String(error)}`,
      `先备份该文件，再检查 ${path}.bak 是否可恢复（可用 restore-profile 从备份还原）；DSH 会拒绝覆盖损坏文件。`,
    )
  }
}

/**
 * Platform-specific install locations checked after PATH. Mirrors the Python
 * toolchain module used by Thor, so doctor and executors agree on discovery.
 */
export function kicadCliCandidates(env, platform = process.platform) {
  const candidates = [
    '/Applications/KiCad/KiCad.app/Contents/MacOS/kicad-cli',
    '/Applications/KiCad/KiCad.app/Contents/Helpers/kicad-cli',
    '/usr/local/bin/kicad-cli',
    '/opt/homebrew/bin/kicad-cli',
    '/usr/bin/kicad-cli',
    '/snap/bin/kicad-cli',
  ]
  if (platform === 'win32') {
    const joinPath = win32.join
    const roots = [
      env.ProgramFiles,
      env['ProgramFiles(x86)'],
      env.LOCALAPPDATA === undefined ? undefined : joinPath(env.LOCALAPPDATA, 'Programs'),
    ]
    for (const root of roots) {
      if (root === undefined) continue
      candidates.push(joinPath(root, 'KiCad', 'bin', 'kicad-cli.exe'))
      for (const version of ['10.0', '9.0', '8.0', '7.0']) {
        candidates.push(joinPath(root, 'KiCad', version, 'bin', 'kicad-cli.exe'))
      }
    }
  }
  return [...new Set(candidates)]
}

/**
 * PlatformIO Core locations checked after PATH. Mirrors Brokkr's Python
 * discovery; installing pio is optional and never blocks the canvas.
 */
export function platformioCandidates(env, platform = process.platform, home = homedir()) {
  const candidates = []
  if (typeof env.PLATFORMIO_PATH === 'string' && env.PLATFORMIO_PATH.trim() !== '') {
    candidates.push(env.PLATFORMIO_PATH)
  }
  if (platform === 'win32') {
    candidates.push(win32.join(home, '.platformio', 'penv', 'Scripts', 'pio.exe'))
  } else {
    candidates.push(posix.join(home, '.platformio', 'penv', 'bin', 'pio'))
    candidates.push('/usr/local/bin/pio', '/opt/homebrew/bin/pio')
  }
  return [...new Set(candidates)]
}

function platformioFix(platform) {
  if (platform === 'win32') {
    return 'py -3 -m venv .venv && .venv\\Scripts\\pip install platformio，并设置 PLATFORMIO_PATH=.venv\\Scripts\\pio.exe；没有 PlatformIO 时固件构建返回 PIO_MISSING。'
  }
  return 'python3 -m venv .venv && .venv/bin/pip install platformio，并设置 PLATFORMIO_PATH=.venv/bin/pio；没有 PlatformIO 时固件构建返回 PIO_MISSING。'
}

function kicadFix(platform) {
  if (platform === 'win32') {
    return '安装 KiCad 10（https://www.kicad.org/download/），并设置 KICAD_CLI_PATH=C:\\Program Files\\KiCad\\10.0\\bin\\kicad-cli.exe（或加入 PATH）；没有 KiCad 时电气门禁返回 KICAD_MISSING。'
  }
  if (platform === 'darwin') {
    return 'brew install --cask kicad，或安装 KiCad 10.0.8；脚本会自动查找 /Applications/KiCad 与 Homebrew 路径；没有 KiCad 时电气门禁返回 KICAD_MISSING。'
  }
  return '用发行版包管理器安装 KiCad 10（sudo apt install kicad 或 Flatpak/Snap），确保 kicad-cli 在 PATH；也可设置 KICAD_CLI_PATH；没有 KiCad 时电气门禁返回 KICAD_MISSING。'
}

function cadqueryFix(platform) {
  if (platform === 'win32') {
    return 'py -3 -m venv .venv && .venv\\Scripts\\pip install "cadquery==2.8.0"；然后设置 HERMOD_PYTHON=.venv\\Scripts\\python.exe。'
  }
  return 'python3 -m venv .venv && .venv/bin/pip install "cadquery==2.8.0"；然后设置 HERMOD_PYTHON=.venv/bin/python。'
}

function cadqueryPython(options) {
  const candidates = []
  const windows = options.platform === 'win32'
  const joinPath = windows ? win32.join : posix.join
  const venvPython = windows
    ? joinPath('.venv', 'Scripts', 'python.exe')
    : joinPath('.venv', 'bin', 'python')
  if (options.python !== undefined) candidates.push(options.python)
  if (options.env.HERMOD_PYTHON !== undefined) candidates.push(options.env.HERMOD_PYTHON)
  candidates.push(
    joinPath(options.cwd, venvPython),
    joinPath(options.cwd, '..', 'dsh-hermod-magni', venvPython),
    windows ? 'python' : 'python3',
    'python',
  )
  for (const python of [...new Set(candidates)]) {
    if (isAbsolute(python) && !existsSync(python)) continue
    const result = options.run(python, [
      '-I',
      '-c',
      'import cadquery; print(cadquery.__version__)',
    ])
    if (result.ok) return { python, version: parseSemver(result.stdout)?.raw ?? result.stdout.trim() }
  }
  return undefined
}

/**
 * Run every preflight check. All I/O is injectable for tests.
 * @param {object} [options]
 * @param {NodeJS.ProcessEnv} [options.env]
 * @param {string} [options.home]
 * @param {string} [options.cwd]
 * @param {string} [options.python]
 * @param {string} [options.nodeVersion]
 * @param {NodeJS.Platform} [options.platform]
 * @param {(command: string, args: string[]) => {ok: boolean, status?: number|null, stdout?: string, stderr?: string, error?: string}} [options.run]
 * @param {typeof statfsSync} [options.statfs]
 * @returns {object} report
 */
export function runChecks(options = {}) {
  const env = options.env ?? process.env
  const home = resolve(options.home ?? env.DSH_HOME ?? join(homedir(), '.dsh'))
  const cwd = resolve(options.cwd ?? process.cwd())
  const nodeVersion = options.nodeVersion ?? process.versions.node
  const run = options.run ?? defaultRunner
  const statfs = options.statfs ?? statfsSync
  const platform = options.platform ?? process.platform
  const checks = []

  const node = parseSemver(nodeVersion)
  checks.push(
    node !== undefined &&
    (node.major > MIN_NODE_MAJOR || (node.major === MIN_NODE_MAJOR && node.minor >= MIN_NODE_MINOR))
      ? check('node', 'pass', 'Node.js', `v${node.raw}`)
      : check(
          'node',
          'fail',
          'Node.js',
          node === undefined ? nodeVersion : `v${node.raw}`,
          `安装 Node.js ${MIN_NODE_MAJOR}.${MIN_NODE_MINOR} 或更新版本（DSH ${EXPECTED_DSH} 要求 >= ${MIN_NODE_MAJOR}.${MIN_NODE_MINOR}）。`,
        ),
  )

  const dsh = run('dsh', ['--version'])
  if (!dsh.ok) {
    checks.push(
      check(
        'dsh',
        'warn',
        'DSH CLI',
        dsh.error ?? dsh.stderr?.trim() ?? '未找到 dsh 命令。',
        `npm i -g @deepseek-ai/dsh@${EXPECTED_DSH}`,
      ),
    )
  } else {
    const version = parseSemver(dsh.stdout) ?? parseSemver(dsh.stderr)
    const expected = parseSemver(EXPECTED_DSH)
    if (version === undefined) {
      checks.push(check('dsh', 'warn', 'DSH CLI', dsh.stdout.trim() || '版本输出为空。'))
    } else if (version.raw === EXPECTED_DSH) {
      checks.push(check('dsh', 'pass', 'DSH CLI', `v${version.raw}`))
    } else if (expected !== undefined && compareTo(version, expected) < 0) {
      checks.push(
        check(
          'dsh',
          'warn',
          'DSH CLI',
          `v${version.raw} 低于目标 v${EXPECTED_DSH}。`,
          `npm i -g @deepseek-ai/dsh@${EXPECTED_DSH}`,
        ),
      )
    } else {
      checks.push(
        check(
          'dsh',
          'warn',
          'DSH CLI',
          `v${version.raw} 与目标 v${EXPECTED_DSH} 不同。`,
          `切换到目标版本：npm i -g @deepseek-ai/dsh@${EXPECTED_DSH}`,
        ),
      )
    }
  }

  try {
    writeProbe(home)
    checks.push(check('dsh-home', 'pass', 'DSH_HOME', `${home} 可写。`))
  } catch (error) {
    checks.push(
      check(
        'dsh-home',
        'fail',
        'DSH_HOME',
        `${home} 不可写：${error instanceof Error ? error.message : String(error)}`,
        '设置可写的 DSH_HOME（例如 export DSH_HOME="$HOME/.dsh"）后重试。',
      ),
    )
  }

  const profile = findHermodProfile(home)
  checks.push(
    profile === undefined
      ? check(
          'hermod-profile',
          'warn',
          'Hermod 安装',
          `未在 ${join(home, 'profiles')} 下发现依赖 dsh-hermod 的 profile。`,
          '按 docs/onboarding-local.md 把 Bundle tarball 装入本机 profile。',
        )
      : check('hermod-profile', 'pass', 'Hermod 安装', profile),
  )

  let kicad
  for (const command of ['kicad-cli', ...kicadCliCandidates(env, platform)]) {
    const result = run(command, ['--version'])
    if (result.ok) {
      kicad = { command, result }
      break
    }
  }
  if (kicad === undefined) {
    checks.push(
      check('kicad', 'warn', 'KiCad', '未找到 kicad-cli。', kicadFix(platform)),
    )
  } else {
    const version = parseSemver(kicad.result.stdout) ?? parseSemver(kicad.result.stderr)
    const located = kicad.command === 'kicad-cli' ? '' : ` · ${kicad.command}`
    checks.push(
      version === undefined
        ? check(
            'kicad',
            'warn',
            'KiCad',
            `${kicad.result.stdout.trim() || '版本输出为空。'}${located}`,
          )
        : version.raw === EXPECTED_KICAD
          ? check('kicad', 'pass', 'KiCad', `v${version.raw}${located}`)
          : check(
              'kicad',
              'warn',
              'KiCad',
              `v${version.raw}${located}（目标 v${EXPECTED_KICAD}）。`,
              `Hermod 以 KiCad ${EXPECTED_KICAD} 验证；请安装该版本或确认规则兼容后设置 KICAD_CLI_PATH。`,
            ),
    )
  }

  const cadquery = cadqueryPython({ env, cwd, run, platform, ...(options.python === undefined ? {} : { python: options.python }) })
  if (cadquery === undefined) {
    checks.push(
      check(
        'cadquery',
        'warn',
        'CadQuery',
        '未找到可导入 cadquery 的 Python 解释器。',
        cadqueryFix(platform),
      ),
    )
  } else {
    const cqVersion = parseSemver(cadquery.version)
    const expected = parseSemver(EXPECTED_CADQUERY)
    const compatible =
      cqVersion === undefined ||
      expected === undefined ||
      (cqVersion.major === expected.major && cqVersion.minor === expected.minor)
    checks.push(
      compatible
        ? check('cadquery', 'pass', 'CadQuery', `${cadquery.version} · ${cadquery.python}`)
        : check(
            'cadquery',
            'warn',
            'CadQuery',
            `${cadquery.version} · ${cadquery.python}（目标 ${EXPECTED_CADQUERY}）。`,
            `Hermod 以 CadQuery ${EXPECTED_CADQUERY} 验证；请在该虚拟环境安装 cadquery==${EXPECTED_CADQUERY}.0 或确认 API 兼容。`,
          ),
    )
  }

  let platformio
  for (const command of ['pio', ...platformioCandidates(env, platform, home)]) {
    const result = run(command, ['--version'])
    if (result.ok) {
      platformio = { command, result }
      break
    }
  }
  if (platformio === undefined) {
    checks.push(
      check(
        'platformio',
        'warn',
        'PlatformIO',
        '未找到 PlatformIO Core（pio）。',
        platformioFix(platform),
      ),
    )
  } else {
    const version = parseSemver(platformio.result.stdout) ?? parseSemver(platformio.result.stderr)
    const located = platformio.command === 'pio' ? '' : ` · ${platformio.command}`
    checks.push(
      version === undefined
        ? check(
            'platformio',
            'warn',
            'PlatformIO',
            `${platformio.result.stdout.trim() || '版本输出为空。'}${located}`,
          )
        : version.major < MIN_PLATFORMIO_MAJOR
          ? check(
              'platformio',
              'warn',
              'PlatformIO',
              `v${version.raw}${located}（要求 >= ${MIN_PLATFORMIO_MAJOR}.0）。`,
              '升级 PlatformIO Core：pip install -U platformio，并重新设置 PLATFORMIO_PATH。',
            )
          : check('platformio', 'pass', 'PlatformIO', `v${version.raw}${located}`),
    )
  }

  let freeBytes
  try {
    const stats = statfs(home)
    freeBytes = Number(stats.bavail) * Number(stats.bsize)
  } catch {
    freeBytes = undefined
  }
  if (freeBytes === undefined) {
    checks.push(check('disk', 'warn', '磁盘空间', '无法读取可用空间。'))
  } else if (freeBytes < HARD_MIN_FREE_BYTES) {
    checks.push(
      check(
        'disk',
        'warn',
        '磁盘空间',
        `仅剩 ${(freeBytes / 1024 / 1024).toFixed(0)} MB。`,
        '至少预留 2 GB：KiCad STEP 导出、网格缓存与画布备份都会写入磁盘。',
      ),
    )
  } else {
    checks.push(
      check(
        'disk',
        'pass',
        '磁盘空间',
        `${(freeBytes / 1024 / 1024 / 1024).toFixed(1)} GB 可用。`,
      ),
    )
  }

  const storePath = join(home, 'hermod-canvases.json')
  checks.push(canvasStoreCheck(storePath))

  const tracesPath = join(home, 'kvasir-traces.jsonl')
  checks.push(
    existsSync(tracesPath)
      ? check('kvasir-traces', 'info', 'Kvasir 留痕', `${tracesPath} 可读取。`)
      : check('kvasir-traces', 'info', 'Kvasir 留痕', '尚未生成留痕，属正常现象。'),
  )

  const metricsPath = join(home, 'hermod-metrics.jsonl')
  checks.push(
    existsSync(metricsPath)
      ? check('metrics', 'info', '本地指标', `${metricsPath}（仅本机，不上传）。`)
      : check('metrics', 'info', '本地指标', '首次门禁后生成，仅保存在本机。'),
  )

  const bundleRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  const manifestPath = join(bundleRoot, 'package.json')
  const patchPath = join(bundleRoot, 'cordis.patch.yml')
  if (existsSync(manifestPath) && existsSync(patchPath)) {
    let version = 'unknown'
    try {
      version = JSON.parse(readFileSync(manifestPath, 'utf8')).version ?? version
    } catch {
      // The manifest check below still reports the missing patch if any.
    }
    checks.push(check('bundle', 'pass', 'Bundle', `dsh-hermod@${version} · patch 就绪。`))
  } else {
    checks.push(
      check(
        'bundle',
        'warn',
        'Bundle',
        '当前目录不是完整的 dsh-hermod Bundle（缺少 package.json 或 cordis.patch.yml）。',
        '从解压后的 dsh-hermod Bundle 目录运行本脚本。',
      ),
    )
  }

  const counts = checks.reduce(
    (acc, entry) => {
      acc[entry.status] += 1
      return acc
    },
    { pass: 0, warn: 0, fail: 0, info: 0 },
  )
  const fixes = checks.filter((entry) => entry.fix !== undefined).map((entry) => ({
    id: entry.id,
    fix: entry.fix,
  }))

  return {
    tool: DOCTOR_VERSION,
    generatedAt: new Date().toISOString(),
    passed: counts.fail === 0,
    ready: counts.fail === 0 && counts.warn === 0,
    home,
    counts,
    fixes,
    checks,
  }
}

export function formatReport(report) {
  const label = { pass: 'PASS', warn: 'WARN', fail: 'FAIL', info: 'INFO' }
  const lines = [`${report.tool} · ${report.home}`]
  for (const entry of report.checks) {
    lines.push(`[${label[entry.status]}] ${entry.label}: ${entry.detail}`)
  }
  if (report.fixes.length > 0) {
    lines.push('', '修复建议：')
    for (const entry of report.fixes) lines.push(`- ${entry.id}: ${entry.fix}`)
  }
  lines.push(
    '',
    report.ready
      ? '结果：READY（全部检查通过）'
      : report.passed
        ? '结果：PASS WITH WARNINGS（可以启动，完整链路可能缺少工具链）'
        : '结果：BLOCKED（先修复 FAIL 项）',
  )
  return lines.join('\n')
}

function parseArgs(argv) {
  const options = { json: false }
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]
    if (arg === '--json') options.json = true
    else if (arg === '--home') options.home = argv[++index]
    else if (arg === '--python') options.python = argv[++index]
    else if (arg === '--help' || arg === '-h') options.help = true
    else throw new Error(`Unknown argument: ${arg}`)
  }
  return options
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
    console.log('Usage: node scripts/doctor.mjs [--json] [--home <dir>] [--python <path>]')
    return
  }
  const report = runChecks({
    ...(options.home === undefined ? {} : { home: options.home }),
    ...(options.python === undefined ? {} : { python: options.python }),
  })
  console.log(options.json ? JSON.stringify(report, null, 2) : formatReport(report))
  if (!report.passed) process.exitCode = 1
}

const invokedPath =
  process.argv[1] === undefined
    ? undefined
    : pathToFileURL(realpathSync(resolve(process.argv[1]))).href
const modulePath = pathToFileURL(realpathSync(fileURLToPath(import.meta.url))).href
if (invokedPath === modulePath) main()
