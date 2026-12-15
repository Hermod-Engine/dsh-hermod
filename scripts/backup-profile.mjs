#!/usr/bin/env node
/**
 * Create a local, verifiable backup of Hermod data before an upgrade.
 *
 * Copies canvases, traces, metrics, promotions and the Hermod DSH profile
 * manifest into a directory with a SHA-256 manifest. No network, no upload.
 * Generated designs are excluded unless --include-designs is passed.
 *
 * Usage:
 *   node scripts/backup-profile.mjs --out <dir> [--home <DSH_HOME>]
 *       [--profile hermod] [--include-designs] [--force] [--json]
 */

import { createHash } from 'node:crypto'
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, posix, relative, resolve, sep } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

export const BACKUP_VERSION = 'hermod-backup@0.1.0'
export const BACKUP_FORMAT = 'hermod-profile-backup@1'

const DATA_FILES = [
  'hermod-canvases.json',
  'hermod-canvases.json.bak',
  'hermod-canvases.sqlite',
  'hermod-canvases.sqlite-wal',
  'hermod-canvases.sqlite-shm',
  'kvasir-traces.jsonl',
  'hermod-metrics.jsonl',
  'hermod-metrics.jsonl.1',
  'mimir-promotions.json',
]
const PROFILE_FILES = ['package.json', 'pnpm-lock.yaml', 'cordis.patch.yml']

export class BackupError extends Error {
  constructor(code, message) {
    super(message)
    this.name = 'BackupError'
    this.code = code
  }
}

function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function safeProfileName(value) {
  if (typeof value !== 'string' || !/^[A-Za-z0-9._-]+$/.test(value) || value === '.' || value === '..') {
    throw new BackupError('BACKUP_INVALID_ARGS', `Invalid profile name: ${String(value)}`)
  }
  return value
}

export function sha256File(path) {
  return createHash('sha256').update(readFileSync(path)).digest('hex')
}

function walkFiles(root, current = root) {
  const files = []
  for (const entry of readdirSync(current, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name),
  )) {
    const full = join(current, entry.name)
    if (entry.isDirectory()) {
      files.push(...walkFiles(root, full))
    } else if (entry.isFile()) {
      files.push(full)
    }
  }
  return files
}

/** Resolve the local files that belong in a backup, in deterministic order. */
export function collectBackupSources({ home, profile = 'hermod', includeDesigns = false }) {
  const homeDir = resolve(home ?? process.env.DSH_HOME ?? join(homedir(), '.dsh'))
  const profileName = safeProfileName(profile)
  const sources = []

  for (const name of DATA_FILES) {
    sources.push({
      path: `data/${name}`,
      source: join(homeDir, name),
      kind: 'data',
    })
  }
  for (const name of PROFILE_FILES) {
    sources.push({
      path: `profile/${name}`,
      source: join(homeDir, 'profiles', profileName, name),
      kind: 'profile',
    })
  }
  if (includeDesigns) {
    const designsRoot = join(homeDir, 'hermod-designs')
    if (existsSync(designsRoot)) {
      for (const source of walkFiles(designsRoot)) {
        const rel = relative(designsRoot, source).split(sep).join(posix.sep)
        sources.push({
          path: `designs/${rel}`,
          source,
          kind: 'designs',
        })
      }
    }
  }
  return sources.filter((entry) => existsSync(entry.source) && statSync(entry.source).isFile())
}

function ensureEmptyTarget(outDir, force) {
  if (!existsSync(outDir)) return
  const entries = readdirSync(outDir)
  if (entries.length > 0 && !force) {
    throw new BackupError(
      'BACKUP_TARGET_NOT_EMPTY',
      `Backup directory ${outDir} is not empty; choose a new directory or pass --force.`,
    )
  }
}

/**
 * Create a backup directory with manifest.json and copied files.
 * @param {{home?: string, profile?: string, out: string, includeDesigns?: boolean, force?: boolean, now?: string}} options
 */
export function createBackup(options) {
  if (typeof options.out !== 'string' || options.out.trim() === '') {
    throw new BackupError('BACKUP_INVALID_ARGS', 'An --out directory is required.')
  }
  const home = resolve(options.home ?? process.env.DSH_HOME ?? join(homedir(), '.dsh'))
  const profile = safeProfileName(options.profile ?? 'hermod')
  const outDir = resolve(options.out)
  const now = options.now ?? new Date().toISOString()
  ensureEmptyTarget(outDir, options.force === true)

  const sources = collectBackupSources({
    home,
    profile,
    includeDesigns: options.includeDesigns === true,
  })
  mkdirSync(outDir, { recursive: true })
  const files = []
  for (const entry of sources) {
    const target = join(outDir, ...entry.path.split('/'))
    mkdirSync(dirname(target), { recursive: true })
    copyFileSync(entry.source, target)
    const bytes = statSync(target).size
    files.push({
      path: entry.path,
      kind: entry.kind,
      bytes,
      sha256: sha256File(target),
    })
  }
  const manifest = {
    format: BACKUP_FORMAT,
    tool: BACKUP_VERSION,
    createdAt: now,
    home,
    profile,
    includeDesigns: options.includeDesigns === true,
    files,
  }
  writeFileSync(join(outDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')
  return {
    tool: BACKUP_VERSION,
    format: BACKUP_FORMAT,
    passed: true,
    outDir,
    createdAt: now,
    profile,
    fileCount: files.length,
    totalBytes: files.reduce((sum, file) => sum + file.bytes, 0),
    files,
  }
}

/** Map a manifest path to its destination under DSH_HOME. */
export function backupTargetPath(home, profile, manifestPath) {
  const pieces = manifestPath.split('/')
  const rest = pieces.slice(1)
  if (
    pieces.some((part) => part === '' || part === '.' || part === '..') ||
    manifestPath.startsWith('/') ||
    manifestPath.includes('\\') ||
    rest.length === 0
  ) {
    throw new BackupError('BACKUP_PATH_UNSAFE', `Unsafe path in backup manifest: ${manifestPath}`)
  }
  if (pieces[0] === 'data' && rest.length === 1) return join(home, rest[0])
  if (pieces[0] === 'profile' && rest.length === 1) {
    return join(home, 'profiles', safeProfileName(profile), rest[0])
  }
  if (pieces[0] === 'designs') return join(home, 'hermod-designs', ...rest)
  throw new BackupError('BACKUP_PATH_UNSAFE', `Unknown backup path prefix: ${manifestPath}`)
}

function parseArgs(argv) {
  const options = { profile: 'hermod', includeDesigns: false, force: false, json: false }
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]
    if (arg === '--out') options.out = argv[++index]
    else if (arg === '--home') options.home = argv[++index]
    else if (arg === '--profile') options.profile = argv[++index]
    else if (arg === '--include-designs') options.includeDesigns = true
    else if (arg === '--force') options.force = true
    else if (arg === '--json') options.json = true
    else if (arg === '--help' || arg === '-h') options.help = true
    else throw new BackupError('BACKUP_INVALID_ARGS', `Unknown argument: ${arg}`)
  }
  return options
}

function main() {
  let options
  try {
    options = parseArgs(process.argv.slice(2))
  } catch (error) {
    if (process.argv.includes('--json')) {
      console.log(
        JSON.stringify(
          {
            tool: BACKUP_VERSION,
            passed: false,
            errors: [{ code: error.code ?? 'BACKUP_FAILED', message: error.message }],
          },
          null,
          2,
        ),
      )
    } else {
      console.error(error instanceof Error ? error.message : String(error))
    }
    process.exitCode = 2
    return
  }
  if (options.help) {
    console.log(
      'Usage: node scripts/backup-profile.mjs --out <dir> [--home <dir>] [--profile hermod] [--include-designs] [--force] [--json]',
    )
    return
  }
  try {
    const report = createBackup(options)
    console.log(
      options.json
        ? JSON.stringify(report, null, 2)
        : `${report.tool}: backed up ${report.fileCount} file(s) (${report.totalBytes} bytes) to ${report.outDir}`,
    )
  } catch (error) {
    if (options.json) {
      console.log(
        JSON.stringify(
          {
            tool: BACKUP_VERSION,
            passed: false,
            errors: [{ code: error.code ?? 'BACKUP_FAILED', message: error.message }],
          },
          null,
          2,
        ),
      )
    } else {
      console.error(error instanceof Error ? error.message : String(error))
    }
    process.exitCode = 1
  }
}

const invokedPath =
  process.argv[1] === undefined
    ? undefined
    : pathToFileURL(realpathSync(resolve(process.argv[1]))).href
const modulePath = pathToFileURL(realpathSync(fileURLToPath(import.meta.url))).href
if (invokedPath === modulePath) main()
