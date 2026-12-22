import { test } from 'node:test'
import assert from 'node:assert/strict'
import { advance } from '../src/game/lights.ts'

test('each input lights one lamp and the next input after the last lamp resets the counter', () => {
  let count = 0
  for (const expected of [1, 2, 3, 0]) {
    count = advance(count)
    assert.equal(count, expected)
  }
})
