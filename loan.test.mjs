import test from 'node:test'
import assert from 'node:assert/strict'
import {quote} from './loan.mjs'
test('12% fixed APR amortization',()=>{
  assert.equal(quote(10000,12).payment.toFixed(2),'888.49')
  assert.ok(quote(10000,24).interest > quote(10000,12).interest)
})
