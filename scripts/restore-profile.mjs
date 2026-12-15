#!/usr/bin/env node
/**
 * Restore Hermod data from a verified local backup created by backup-profile.
 *
 * Every file is hash-checked against manifest.json before anything is written.
 * Existing target files require --force; --dry-run only prints the plan.
 *
 * Usage:
 *   node scripts/restore-profile.mjs --backup <dir> [--home <DSH_HOME>]
 *       [--force] [--dry-run] [--json]
 */

import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { BackupError, backupTargetPath, sha256File } from './backup-profile.mjs'

export const RESTORE_VERSION = 'hermod-restore@0.1.0'

function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readManifest(backupDir) {
  const manifestPath = join(backupDir, 'manifest.json')
  if (!existsSync(manifestPath)) {
    throw new BackupError('BACKUP_MANIFEST_INVALID', `Missing manifest.json in ${backupDir}.`)
  }
  let raw
  try {
    raw = JSON.parse(readFileSync(manifestPath, 'utf8'))
  } catch (error) {
    throw new BackupError(
      'BACKUP_MANIFEST_INVALID',
      `manifest.json is not valid JSON: ${error instanceof Error ? error.message : String(error)}`,
    )
  }
  if (
    !isRecord(raw) ||
    raw.format !== 'hermod-profile-backup@1' ||
    typeof raw.profile !== 'string' ||
    !Array.isArray(raw.files)
  ) {
    throw new BackupError('BACKUP_MANIFEST_INVALID', 'manifest.json has an unsupported format.')
  }
  for (const file of raw.files) {
    if (
      !isRecord(file) ||
      typeof file.path !== 'string' ||
      typeof file.sha256 !== 'string' ||
      !/^[0-9a-f]{64}$/.test(file.sha256) ||
      typeof file.bytes !== 'number' ||
      !Number.isFinite(file.bytes) ||
      file.bytes < 0
    ) {
      throw new BackupError('BACKUP_MANIFEST_INVALID', 'manifest.json contains an invalid file entry.')
    }
  }
  return raw
}

/**
 * Restore a backup into DSH_HOME.
 * @param {{backup: string, home?: string, force?: boolean, dryRun?: boolean}} options
 */
export function restoreProfile(options) {
  if (typeof options.backup !== 'string' || options.backup.trim() === '') {
    throw new BackupError('BACKUP_INVALID_ARGS', 'A --backup directory is required.')
  }
  const backupDir = resolve(options.backup)
  const home = resolve(options.home ?? process.env.DSH_HOME ?? join(homedir(), '.dsh'))
  const force = options.force === true
  const dryRun = options.dryRun === true
  const manifest = readManifest(backupDir)

  const plan = []
  for (const file of manifest.files) {
    const source = join(backupDir, ...file.path.split('/'))
    const target = backupTargetPath(home, manifest.profile, file.path)
    if (!existsSync(source) || !statSync(source).isFile()) {
      throw new BackupError('BACKUP_INTEGRITY_FAILED', `Backup file is missing: ${file.path}`)
    }
    const bytes = statSync(source).size
    const digest = sha256File(source)
    if (bytes !== file.bytes || digest !== file.sha256) {
      throw new BackupError(
        'BACKUP_INTEGRITY_FAILED',
        `Backup file failed integrity check: ${file.path} (expected ${file.sha256}, got ${digest})`,
      )
    }
    plan.push({ path: file.path, source, target, bytes, sha256: digest, exists: existsSync(target) })
  }

  const existing = plan.filter((entry) => entry.exists)
  if (!dryRun && existing.length > 0 && !force) {
    throw new BackupError(
      'RESTORE_TARGET_EXISTS',
      `${existing.length} target file(s) already exist under ${home}; pass --force to overwrite.`,
    )
  }

  if (!dryRun) {
    for (const entry of plan) {
      mkdirSync(dirname(entry.target), { recursive: true })
      const temp = `${entry.target}.restore-tmp`
      copyFileSync(entry.source, temp)
      if (existsSync(entry.target)) rmSync(entry.target, { force: true })
      renameSync(temp, entry.target)
    }
    // Restoring a SQLite database invalidates stale WAL/SHM sidecars that were
    // not part of the backup.
    if (plan.some((entry) => entry.path === 'data/hermod-canvases.sqlite')) {
      for (const suffix of ['-wal', '-shm']) {
        const sidecar = `data/hermod-canvases.sqlite${suffix}`
        if (!plan.some((entry) => entry.path === sidecar)) {
          rmSync(join(home, `hermod-canvases.sqlite${suffix}`), { force: true })
        }
      }
    }
  }

  return {
    tool: RESTORE_VERSION,
    restored: !dryRun,
    dryRun,
    home,
    profile: manifest.profile,
    backup: backupDir,
    fileCount: plan.length,
    totalBytes: plan.reduce((sum, entry) => sum + entry.bytes, 0),
    overwritten: existing.length,
    files: plan.map((entry) => ({
      path: entry.path,
      target: entry.target,
      bytes: entry.bytes,
      sha256: entry.sha256,
    })),
  }
}

function parseArgs(argv) {
  const options = { force: false, dryRun: false, json: false }
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]
    if (arg === '--backup') options.backup = argv[++index]
    else if (arg === '--home') options.home = argv[++index]
    else if (arg === '--force') options.force = true
    else if (arg === '--dry-run') options.dryRun = true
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
            tool: RESTORE_VERSION,
            passed: false,
            errors: [{ code: error.code ?? 'RESTORE_FAILED', message: error.message }],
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
      'Usage: node scripts/restore-profile.mjs --backup <dir> [--home <dir>] [--force] [--dry-run] [--json]',
    )
    return
  }
  try {
    const report = restoreProfile(options)
    console.log(
      options.json
        ? JSON.stringify(report, null, 2)
        : `${report.tool}: ${report.dryRun ? 'would restore' : 'restored'} ${report.fileCount} file(s) (${report.totalBytes} bytes) to ${report.home}${report.overwritten > 0 ? ` · ${report.overwritten} overwritten` : ''}`,
    )
  } catch (error) {
    if (options.json) {
      console.log(
        JSON.stringify(
          {
            tool: RESTORE_VERSION,
            passed: false,
            errors: [{ code: error.code ?? 'RESTORE_FAILED', message: error.message }],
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
