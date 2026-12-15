import { test } from 'node:test'
import assert from 'node:assert/strict'
import { calculatorReducer, initialState } from './calculator.js'

const OPS = { '+': '+', '-': '−', '*': '×', '/': '÷' }

const run = (keys) =>
  [...keys].reduce((state, k) => {
    if (/\d/.test(k)) return calculatorReducer(state, { type: 'digit', value: k })
    if (OPS[k]) return calculatorReducer(state, { type: 'operator', value: OPS[k] })
    const type = { '.': 'decimal', '=': 'equals', '%': 'percent', '<': 'delete', n: 'sign' }[k]
    return calculatorReducer(state, { type })
  }, initialState).current

test('basic operations', () => {
  assert.equal(run('12+3='), '15')
  assert.equal(run('9-12='), '-3')
  assert.equal(run('6*7='), '42')
  assert.equal(run('8/2='), '4')
})

test('chaining, decimals and editing', () => {
  assert.equal(run('2+3*4='), '20') // left to right, like a basic calculator
  assert.equal(run('.1+.2='), '0.3')
  assert.equal(run('5+*2='), '10')
  assert.equal(run('123<'), '12')
  assert.equal(run('50%'), '0.5')
  assert.equal(run('5n'), '-5')
})

test('divide by zero recovers', () => {
  assert.equal(run('5/0='), 'Error')
  assert.equal(run('5/0=7'), '7')
})
