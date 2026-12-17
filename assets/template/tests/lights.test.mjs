import { test } from 'node:test'
import assert from 'node:assert/strict'
import { advance } from '../src/game/lights.js'

test('输入逐次点亮，全部点亮后可重置', () => {
  let count = 0
  for (const expected of [1, 2, 3, 0]) {
    count = advance(count)
    assert.equal(count, expected)
  }
})
