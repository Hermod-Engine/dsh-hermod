#!/usr/bin/env node
/**
 * Materialize the Hello Hermod sample project.
 *
 * Copies the bundled example to a writable directory and resolves every
 * `__HERMOD_SAMPLE__` placeholder to that absolute path, so the generated
 * contract can be pasted into the canvas without hand-editing paths.
 *
 * Usage:
 *   node scripts/sample.mjs [--to <dir>] [--force] [--json]
 */

import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

export const SAMPLE_VERSION = 'hermod-sample@0.1.0'
const BUNDLE_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const SAMPLE_SOURCE = join(BUNDLE_ROOT, 'examples', 'hello-hermod')
const PLACEHOLDER = '__HERMOD_SAMPLE__'

/** Resolve template placeholders without breaking JSON escaping. */
export function renderContractTemplate(template, target) {
  const resolved = JSON.stringify(target).slice(1, -1)
  return template.split(PLACEHOLDER).join(resolved)
}

/** Copy the sample and resolve its contract paths. */
export function prepareSample({ to, force = false, from = SAMPLE_SOURCE } = {}) {
  const target = resolve(to ?? join(homedir(), 'hermod-sample'))
  const source = resolve(from)
  if (target === '/' || target === resolve(homedir())) {
    throw new Error('Refusing to use the filesystem root or home directory as a sample target.')
  }
  if (!existsSync(join(source, 'contract.template.json'))) {
    throw new Error(`Sample source is incomplete: ${source}`)
  }
  if (existsSync(target)) {
    if (!force) {
      throw new Error(`Target ${target} already exists; pass --force to replace it.`)
    }
    rmSync(target, { recursive: true, force: true })
  }
  mkdirSync(dirname(target), { recursive: true })
  cpSync(source, target, { recursive: true })
  const template = readFileSync(join(target, 'contract.template.json'), 'utf8')
  const text = renderContractTemplate(template, target)
  writeFileSync(join(target, 'contract.json'), text, 'utf8')
  const contract = JSON.parse(text)
  return {
    tool: SAMPLE_VERSION,
    sampleDir: target,
    contractPath: join(target, 'contract.json'),
    files: readdirSync(target).sort(),
    contract,
  }
}

function parseArgs(argv) {
  const options = { force: false, json: false }
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]
    if (arg === '--to') options.to = argv[++index]
    else if (arg === '--force') options.force = true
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
  if (options.help) {
    console.log('Usage: node scripts/sample.mjs [--to <dir>] [--force] [--json]')
    return
  }
  try {
    const result = prepareSample(options)
    if (options.json) {
      console.log(JSON.stringify(result, null, 2))
      return
    }
    console.log(`示例已就绪：${result.sampleDir}`)
    console.log(`契约文件：${result.contractPath}`)
    console.log('下一步：启动 DSH 画布，把 contract.json 粘贴到产品节点的「契约」标签并运行门禁。')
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
