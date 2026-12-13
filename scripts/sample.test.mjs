import assert from 'node:assert/strict'
import { existsSync, mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { prepareSample, renderContractTemplate } from './sample.mjs'

test('escapes Windows paths when resolving contract placeholders', () => {
  const template = '{"schematicPath":"__HERMOD_SAMPLE__/board/board.kicad_sch"}'
  const text = renderContractTemplate(template, 'C:\\tmp\\hello')
  assert.equal(JSON.parse(text).schematicPath, 'C:\\tmp\\hello/board/board.kicad_sch')
})

test('materializes the sample with absolute contract paths', () => {
  const dir = mkdtempSync(join(tmpdir(), 'hermod-sample-'))
  const target = join(dir, 'hello')
  const result = prepareSample({ to: target })
  assert.equal(result.sampleDir, target)
  assert.equal(result.contract.schematicPath, `${target}/board/board.kicad_sch`)
  assert.equal(result.contract.boardPath, `${target}/board/board.kicad_pcb`)
  assert.equal(result.contract.stepPath, `${target}/mechanical/part-a.step`)
  assert.equal(result.contract.firmwarePath, `${target}/firmware`)
  assert.ok(existsSync(result.contractPath))
  assert.ok(existsSync(join(target, 'firmware', 'hermod.firmware.json')))
  assert.ok(!readFileSync(result.contractPath, 'utf8').includes('__HERMOD_SAMPLE__'))
})

test('refuses to overwrite an existing directory without --force', () => {
  const dir = mkdtempSync(join(tmpdir(), 'hermod-sample-'))
  const target = join(dir, 'hello')
  prepareSample({ to: target })
  assert.throws(() => prepareSample({ to: target }), /already exists/)
  assert.doesNotThrow(() => prepareSample({ to: target, force: true }))
})
