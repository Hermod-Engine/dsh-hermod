#!/usr/bin/env node
/**
 * Install a locally built Hermod beta into a DSH profile.
 *
 * Internal beta testers receive eight tarballs (the bundle plus seven plugins).
 * The bundle declares semver ranges for its plugins, so a plain `pnpm add`
 * would try the public registry. This script pins every plugin with
 * `pnpm.overrides`, merges the profile manifest instead of overwriting it, and
 * runs one deterministic install in the profile directory.
 *
 * Usage:
 *   node scripts/install-beta.mjs --tarballs <dir> [--profile hermod]
 *       [--home <DSH_HOME>] [--dry-run]
 */

import { spawnSync } from 'node:child_process'
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  writeFileSync,
} from 'node:fs'
import { homedir } from 'node:os'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

export const INSTALL_VERSION = 'hermod-install@0.1.0'
export const PLUGIN_PACKAGES = [
  'dsh-hermod',
  'dsh-hermod-canvas',
  'dsh-hermod-heimdall',
  'dsh-hermod-thor',
  'dsh-hermod-magni',
  'dsh-hermod-brokkr',
  'dsh-hermod-mimir',
  'dsh-hermod-kvasir',
]
const BASE_BUNDLES = ['@deepseek-ai/dsh-base', '@deepseek-ai/dsh-web-app']

function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function tarballOf(dir, name) {
  if (!existsSync(dir)) throw new Error(`Tarball directory does not exist: ${dir}`)
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const pattern = new RegExp(`^${escaped}-\\d[^/]*\\.tgz$`)
  const matches = readdirSync(dir)
    .filter((entry) => entry === `${name}.tgz` || pattern.test(entry))
    .sort()
  if (matches.length === 0) throw new Error(`Missing tarball for ${name} in ${dir}`)
  return resolve(dir, matches[matches.length - 1])
}

export function resolveTarballs(dir) {
  const tarballs = {}
  for (const name of PLUGIN_PACKAGES) tarballs[name] = tarballOf(dir, name)
  return tarballs
}

/** Merge tarball pins into an existing profile manifest. */
export function mergeProfileManifest(existing, tarballs, profileName) {
  const manifest = isRecord(existing) ? structuredClone(existing) : {}
  const dependencies = isRecord(manifest.dependencies) ? manifest.dependencies : {}
  for (const name of PLUGIN_PACKAGES) {
    dependencies[name] = fileSpec(tarballs[name])
  }
  manifest.name = typeof manifest.name === 'string' ? manifest.name : `dsh-profile-${profileName}`
  manifest.private = true
  manifest.dependencies = dependencies

  const dsh = isRecord(manifest.dsh) ? manifest.dsh : {}
  const profile = isRecord(dsh.profile) ? dsh.profile : {}
  const bundles = Array.isArray(profile.bundles)
    ? profile.bundles.filter((entry) => typeof entry === 'string')
    : [...BASE_BUNDLES]
  for (const bundle of [...BASE_BUNDLES, 'dsh-hermod']) {
    if (!bundles.includes(bundle)) bundles.push(bundle)
  }
  profile.bundles = bundles
  dsh.profile = profile
  manifest.dsh = dsh

  const pnpm = isRecord(manifest.pnpm) ? manifest.pnpm : {}
  const overrides = isRecord(pnpm.overrides) ? pnpm.overrides : {}
  for (const name of PLUGIN_PACKAGES.filter((entry) => entry !== 'dsh-hermod')) {
    overrides[name] = fileSpec(tarballs[name])
  }
  pnpm.overrides = overrides
  manifest.pnpm = pnpm
  return manifest
}

/**
 * pnpm `file:` specs must use forward slashes; Windows registry paths use
 * backslashes and would otherwise be mis-parsed as escapes.
 */
export function fileSpec(path) {
  return `file:${String(path).replace(/\\/g, '/')}`
}

export function pnpmCommand(platform = process.platform) {
  // Windows resolves pnpm through pnpm.cmd; spawning the bare name fails.
  return platform === 'win32' ? 'pnpm.cmd' : 'pnpm'
}

function defaultRun(command, args, options) {
  const result = spawnSync(command, args, { encoding: 'utf8', ...options })
  return {
    ok: result.error === undefined && result.status === 0,
    stdout: result.stdout ?? '',
    stderr: result.stderr ?? '',
    error: result.error?.message,
  }
}

/**
 * Resolve tarballs and merge them into the profile manifest.
 * `--dry-run` stops before writing or installing.
 */
export function installBeta({
  tarballs,
  profile = 'hermod',
  home,
  dryRun = false,
  run = defaultRun,
  platform = process.platform,
}) {
  const dir = resolve(tarballs)
  const profileHome = resolve(home ?? process.env.DSH_HOME ?? join(homedir(), '.dsh'))
  const profileDir = join(profileHome, 'profiles', profile)
  const resolved = resolveTarballs(dir)
  const manifestPath = join(profileDir, 'package.json')
  const existing = existsSync(manifestPath)
    ? JSON.parse(readFileSync(manifestPath, 'utf8'))
    : {}
  const manifest = mergeProfileManifest(existing, resolved, profile)

  if (dryRun) {
    return {
      tool: INSTALL_VERSION,
      dryRun: true,
      profileDir,
      manifest,
      tarballs: resolved,
    }
  }

  mkdirSync(profileDir, { recursive: true })
  if (existsSync(manifestPath)) {
    copyFileSync(manifestPath, `${manifestPath}.bak`)
  }
  writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')

  // Beta tarballs are repacked under the same 0.1.0 version. pnpm otherwise
  // keeps the cached copy and silently installs stale code; --force re-reads
  // every local tarball so the profile always matches the files on disk.
  const install = run(pnpmCommand(platform), ['install', '--force'], { cwd: profileDir })
  if (!install.ok) {
    throw new Error(
      `pnpm install failed in ${profileDir}: ${
        install.error ?? install.stderr.trim() ?? install.stdout.trim()
      }`,
    )
  }

  return {
    tool: INSTALL_VERSION,
    dryRun: false,
    profileDir,
    manifestPath,
    tarballs: resolved,
    bundles: manifest.dsh.profile.bundles,
    installed: PLUGIN_PACKAGES.every((name) =>
      existsSync(join(profileDir, 'node_modules', name, 'package.json')),
    ),
  }
}

function parseArgs(argv) {
  const options = { profile: 'hermod', dryRun: false, json: false }
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]
    if (arg === '--tarballs') options.tarballs = argv[++index]
    else if (arg === '--profile') options.profile = argv[++index]
    else if (arg === '--home') options.home = argv[++index]
    else if (arg === '--dry-run') options.dryRun = true
    else if (arg === '--json') options.json = true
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
  if (options.help || options.tarballs === undefined) {
    console.log(
      'Usage: node scripts/install-beta.mjs --tarballs <dir> [--profile hermod] [--home <DSH_HOME>] [--dry-run]',
    )
    if (options.help) return
    process.exitCode = 2
    return
  }
  try {
    const result = installBeta(options)
    if (options.json) {
      console.log(JSON.stringify(result, null, 2))
      return
    }
    console.log(`profile：${result.profileDir}`)
    if (result.dryRun) {
      console.log('dry-run：未写入任何文件。')
      return
    }
    console.log(`已安装 ${PLUGIN_PACKAGES.length} 个包；bundle：${result.bundles.join(', ')}`)
    console.log(`下一步：dsh --profile ${options.profile}`)
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error))
    process.exitCode = 1
  }
}

const invokedPath =
  process.argv[1] === undefined
    ? undefined
    : pathToFileURL(realpathSync(resolve(process.argv[1]))).href
const modulePath = pathToFileURL(realpathSync(fileURLToPath(import.meta.url))).href
if (invokedPath === modulePath) main()
