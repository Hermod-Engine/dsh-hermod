import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import {
  PLUGIN_PACKAGES,
  fileSpec,
  installBeta,
  mergeProfileManifest,
  pnpmCommand,
  resolveTarballs,
} from './install-beta.mjs'

function tarballDir() {
  const dir = mkdtempSync(join(tmpdir(), 'hermod-install-'))
  for (const name of PLUGIN_PACKAGES) {
    writeFileSync(join(dir, `${name}-0.1.0.tgz`), '')
  }
  return dir
}

test('resolves all eight tarballs', () => {
  const dir = tarballDir()
  const tarballs = resolveTarballs(dir)
  assert.equal(Object.keys(tarballs).length, PLUGIN_PACKAGES.length)
  assert.equal(tarballs['dsh-hermod'], join(dir, 'dsh-hermod-0.1.0.tgz'))
})

test('merges the profile manifest without dropping user bundles', () => {
  const dir = tarballDir()
  const tarballs = resolveTarballs(dir)
  const manifest = mergeProfileManifest(
    {
      dependencies: { 'my-tool': '^1.0.0' },
      dsh: { profile: { bundles: ['@deepseek-ai/dsh-base', 'my-bundle'] } },
      pnpm: { overrides: { lodash: '^4.0.0' } },
    },
    tarballs,
    'beta',
  )
  assert.equal(manifest.dependencies['my-tool'], '^1.0.0')
  assert.equal(manifest.dependencies['dsh-hermod'], `file:${tarballs['dsh-hermod']}`)
  assert.deepEqual(manifest.dsh.profile.bundles, [
    '@deepseek-ai/dsh-base',
    'my-bundle',
    '@deepseek-ai/dsh-web-app',
    'dsh-hermod',
  ])
  assert.equal(manifest.pnpm.overrides.lodash, '^4.0.0')
  assert.equal(
    manifest.pnpm.overrides['dsh-hermod-thor'],
    `file:${tarballs['dsh-hermod-thor']}`,
  )
})

test('dry-run writes a profile plan without touching disk', () => {
  const dir = tarballDir()
  const home = mkdtempSync(join(tmpdir(), 'hermod-home-'))
  const result = installBeta({ tarballs: dir, home, profile: 'beta', dryRun: true })
  assert.equal(result.dryRun, true)
  assert.equal(result.profileDir, join(home, 'profiles', 'beta'))
  assert.equal(result.manifest.dsh.profile.bundles.at(-1), 'dsh-hermod')
  assert.equal(
    result.manifest.dependencies['dsh-hermod'],
    fileSpec(join(dir, 'dsh-hermod-0.1.0.tgz')),
  )
})

test('uses pnpm.cmd on Windows and pnpm elsewhere', () => {
  assert.equal(pnpmCommand('win32'), 'pnpm.cmd')
  assert.equal(pnpmCommand('darwin'), 'pnpm')
  assert.equal(pnpmCommand('linux'), 'pnpm')
})

test('normalizes Windows tarball paths for pnpm file specs', () => {
  assert.equal(
    fileSpec('C:\\dist\\dsh-hermod-0.1.0.tgz'),
    'file:C:/dist/dsh-hermod-0.1.0.tgz',
  )
})
