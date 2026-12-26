import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import ts from 'typescript'

const source = await readFile(new URL('../src/data/civicPreview.ts', import.meta.url), 'utf8')
const output = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext } }).outputText
const { initialDemo, advanceDemo, departmentFor } = await import('data:text/javascript;base64,' + Buffer.from(output).toString('base64'))

test('complete synthetic workflow and reset', () => {
  let state = advanceDemo(initialDemo, {type:'submit',title:'Example issue',locality:'Example ward',category:'Water supply'})
  assert.equal(state.status,'Under review')
  assert.equal(departmentFor(state.category),'Water Services')
  state = advanceDemo(state,{type:'assign',officer:'Sample officer 01'})
  assert.equal(state.status,'Assigned')
  assert.equal(state.officer,'Sample officer 01')
  state = advanceDemo(state,{type:'start'})
  assert.equal(state.status,'In progress')
  state = advanceDemo(state,{type:'resolve',resolution:'Synthetic work complete.'})
  assert.equal(state.status,'Resolved')
  assert.equal(state.resolution,'Synthetic work complete.')
  state = advanceDemo(state,{type:'close'})
  assert.equal(state.status,'Closed')
  assert.deepEqual(advanceDemo(state,{type:'reset'}), initialDemo)
})
test('reject invalid transitions and missing required fields', () => {
  assert.strictEqual(advanceDemo(initialDemo,{type:'assign',officer:'Sample'}),initialDemo)
  assert.strictEqual(advanceDemo(initialDemo,{type:'submit',title:'  ',locality:'Ward',category:'Water supply'}),initialDemo)
  assert.strictEqual(advanceDemo(initialDemo,{type:'close'}),initialDemo)
  const state = advanceDemo(initialDemo,{type:'submit',title:'Example issue',locality:'Ward',category:'Roads and transportation'})
  assert.strictEqual(advanceDemo(state,{type:'resolve',resolution:'Resolved'}),state)
  assert.strictEqual(advanceDemo(state,{type:'assign',officer:''}),state)
})
test('routing maps the synthetic service categories', () => {
  assert.equal(departmentFor('Roads and transportation'),'Roads and Transportation')
  assert.equal(departmentFor('Waste and sanitation'),'Sanitation')
  assert.equal(departmentFor('Water supply'),'Water Services')
})
