#!/usr/bin/env node
/**
 * Deterministic release gate for the Hermod bundle.
 *
 * The bundle is only a manifest, so its failure modes are all structural:
 * a missing patch layer, a dependency the patch never mounts, or a version
 * spec that would resolve to whatever npm publishes next (`latest`, `*`).
 * This script checks those invariants without any third-party dependency.
 */

import { readFileSync, existsSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const problems = []
const facts = {}

function fail(code, message) {
  problems.push({ code, message })
}

const packagePath = join(root, 'package.json')
if (!existsSync(packagePath)) {
  fail('PACKAGE_MISSING', 'package.json is missing from the bundle root.')
} else {
  const manifest = JSON.parse(readFileSync(packagePath, 'utf8'))

  facts.name = manifest.name
  facts.version = manifest.version

  const patch = manifest.dsh?.bundle?.patch
  if (typeof patch !== 'string' || patch.trim() === '') {
    fail('PATCH_UNDECLARED', 'package.json must declare dsh.bundle.patch.')
  } else {
    facts.patch = patch
    const patchPath = join(root, patch)
    if (!existsSync(patchPath)) {
      fail('PATCH_MISSING', `Declared patch ${patch} does not exist.`)
    } else {
      const text = readFileSync(patchPath, 'utf8')
      if (text.trim() === '') fail('PATCH_EMPTY', `Declared patch ${patch} is empty.`)
      facts.patchBytes = Buffer.byteLength(text)

      const specs = Object.entries(manifest.dependencies ?? {})
      facts.dependencies = specs.map(([name]) => name)
      for (const [name, spec] of specs) {
        if (name.startsWith('dsh-hermod-') && !text.includes(`name: ${name}`)) {
          fail('DEPENDENCY_NOT_MOUNTED', `Dependency ${name} is not mounted by ${patch}.`)
        }
        if (!/\d+\.\d+\.\d+/.test(spec) || /^(workspace|file|link):/.test(spec)) {
          fail('UNPINNED_VERSION', `Dependency ${name} uses unpinned spec "${spec}".`)
        }
        if (/(^|\.)(latest|\*|x)$/.test(spec)) {
          fail('UNPINNED_VERSION', `Dependency ${name} uses unpinned spec "${spec}".`)
        }
      }
      if (specs.length === 0) fail('NO_DEPENDENCIES', 'The bundle mounts no plugins.')
    }
  }

  const files = manifest.files ?? []
  if (!files.includes('cordis.patch.yml')) {
    fail('PATCH_NOT_PACKED', 'package.json files[] must include cordis.patch.yml.')
  }
}

const report = {
  tool: 'dsh-hermod-bundle-validate',
  passed: problems.length === 0,
  facts,
  errors: problems,
}
console.log(JSON.stringify(report, null, 2))
if (!report.passed) process.exitCode = 1
