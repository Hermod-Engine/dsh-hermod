import assert from 'node:assert/strict'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import {
  BackupError,
  BACKUP_FORMAT,
  collectBackupSources,
  createBackup,
} from './backup-profile.mjs'
import { restoreProfile } from './restore-profile.mjs'

function makeHome() {
  const dir = mkdtempSync(join(tmpdir(), 'hermod-home-'))
  mkdirSync(join(dir, 'profiles', 'hermod'), { recursive: true })
  writeFileSync(join(dir, 'profiles', 'hermod', 'package.json'), '{"name":"profile"}\n')
  writeFileSync(join(dir, 'hermod-canvases.json'), '{"version":1,"canvases":[]}\n')
  writeFileSync(join(dir, 'hermod-canvases.json.bak'), '{"version":1,"canvases":[1]}\n')
  writeFileSync(join(dir, 'kvasir-traces.jsonl'), '{"tier":"B"}\n')
  writeFileSync(join(dir, 'hermod-metrics.jsonl'), '{"kind":"gate.run"}\n')
  mkdirSync(join(dir, 'hermod-designs', 'cv1'), { recursive: true })
  writeFileSync(join(dir, 'hermod-designs', 'cv1', 'schematic.kicad_sch'), 'sch')
  return dir
}

test('creates a deterministic manifest and restores files into a fresh home', () => {
  const sourceHome = makeHome()
  const backupDir = mkdtempSync(join(tmpdir(), 'hermod-backup-'))
  const report = createBackup({
    home: sourceHome,
    profile: 'hermod',
    out: backupDir,
    includeDesigns: true,
    now: '2026-12-15T00:00:00.000Z',
  })
  assert.equal(report.passed, true)
  assert.equal(report.fileCount, 6)
  assert.ok(report.files.some((file) => file.path === 'designs/cv1/schematic.kicad_sch'))
  const manifest = JSON.parse(readFileSync(join(backupDir, 'manifest.json'), 'utf8'))
  assert.equal(manifest.format, BACKUP_FORMAT)
  assert.equal(manifest.createdAt, '2026-12-15T00:00:00.000Z')
  assert.equal(manifest.files.length, 6)

  const targetHome = mkdtempSync(join(tmpdir(), 'hermod-restore-'))
  const restored = restoreProfile({ backup: backupDir, home: targetHome })
  assert.equal(restored.restored, true)
  assert.equal(restored.fileCount, 6)
  assert.equal(
    readFileSync(join(targetHome, 'hermod-canvases.json'), 'utf8'),
    '{"version":1,"canvases":[]}\n',
  )
  assert.equal(
    readFileSync(join(targetHome, 'profiles', 'hermod', 'package.json'), 'utf8'),
    '{"name":"profile"}\n',
  )
  assert.equal(
    readFileSync(join(targetHome, 'hermod-designs', 'cv1', 'schematic.kicad_sch'), 'utf8'),
    'sch',
  )
})

test('excludes designs by default and requires --force for non-empty backup dirs', () => {
  const sourceHome = makeHome()
  const backupDir = mkdtempSync(join(tmpdir(), 'hermod-backup-'))
  const report = createBackup({ home: sourceHome, out: backupDir })
  assert.equal(report.fileCount, 5)
  assert.ok(!report.files.some((file) => file.kind === 'designs'))

  assert.throws(
    () => createBackup({ home: sourceHome, out: backupDir }),
    (error) => error instanceof BackupError && error.code === 'BACKUP_TARGET_NOT_EMPTY',
  )
  const forced = createBackup({ home: sourceHome, out: backupDir, force: true })
  assert.equal(forced.fileCount, 5)
})

test('rejects tampered backups and unsafe paths', () => {
  const sourceHome = makeHome()
  const backupDir = mkdtempSync(join(tmpdir(), 'hermod-backup-'))
  createBackup({ home: sourceHome, out: backupDir })
  writeFileSync(join(backupDir, 'data', 'hermod-canvases.json'), 'tampered')
  assert.throws(
    () => restoreProfile({ backup: backupDir, home: mkdtempSync(join(tmpdir(), 'hermod-restore-')) }),
    (error) => error instanceof BackupError && error.code === 'BACKUP_INTEGRITY_FAILED',
  )

  const badDir = mkdtempSync(join(tmpdir(), 'hermod-bad-backup-'))
  const manifest = JSON.parse(readFileSync(join(backupDir, 'manifest.json'), 'utf8'))
  manifest.files = [
    {
      path: 'data/../../escape.json',
      kind: 'data',
      bytes: 1,
      sha256: '0'.repeat(64),
    },
  ]
  writeFileSync(join(badDir, 'manifest.json'), JSON.stringify(manifest))
  assert.throws(
    () => restoreProfile({ backup: badDir, home: mkdtempSync(join(tmpdir(), 'hermod-restore-')) }),
    (error) =>
      error instanceof BackupError &&
      (error.code === 'BACKUP_INTEGRITY_FAILED' || error.code === 'BACKUP_PATH_UNSAFE'),
  )
})

test('restore requires --force for existing targets and supports dry-run', () => {
  const sourceHome = makeHome()
  const backupDir = mkdtempSync(join(tmpdir(), 'hermod-backup-'))
  createBackup({ home: sourceHome, out: backupDir })
  const targetHome = mkdtempSync(join(tmpdir(), 'hermod-restore-'))
  writeFileSync(join(targetHome, 'hermod-canvases.json'), 'old')

  const dry = restoreProfile({ backup: backupDir, home: targetHome, dryRun: true })
  assert.equal(dry.dryRun, true)
  assert.equal(dry.restored, false)
  assert.equal(dry.overwritten, 1)
  assert.equal(readFileSync(join(targetHome, 'hermod-canvases.json'), 'utf8'), 'old')

  assert.throws(
    () => restoreProfile({ backup: backupDir, home: targetHome }),
    (error) => error instanceof BackupError && error.code === 'RESTORE_TARGET_EXISTS',
  )
  const forced = restoreProfile({ backup: backupDir, home: targetHome, force: true })
  assert.equal(forced.restored, true)
  assert.equal(forced.overwritten, 1)
  assert.equal(
    readFileSync(join(targetHome, 'hermod-canvases.json'), 'utf8'),
    '{"version":1,"canvases":[]}\n',
  )
})

test('collectBackupSources ignores missing files and keeps a stable path order', () => {
  const empty = mkdtempSync(join(tmpdir(), 'hermod-empty-home-'))
  assert.deepEqual(collectBackupSources({ home: empty }), [])
  const sources = collectBackupSources({ home: makeHome(), includeDesigns: true })
  assert.deepEqual(
    sources.map((entry) => entry.path),
    [
      'data/hermod-canvases.json',
      'data/hermod-canvases.json.bak',
      'data/kvasir-traces.jsonl',
      'data/hermod-metrics.jsonl',
      'profile/package.json',
      'designs/cv1/schematic.kicad_sch',
    ],
  )
  assert.ok(sources.every((entry) => existsSync(entry.source)))
})
