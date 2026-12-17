import { test } from 'node:test'
import assert from 'node:assert/strict'
import { previousRelease, summary } from '../.github/commit-notes.mjs'

test('compare with the closest earlier stable release, including a double-digit patch', () => {
  const tags = ['v0.2.0', 'v0.1.10', 'v0.1.11-rc.1', 'v0.1.9', 'v0.1.11', 'unrelated']
  assert.equal(previousRelease(tags, 'v0.1.11'), 'v0.1.10')
  assert.equal(previousRelease(tags, 'v0.1.0'), undefined)
})

test('direct commits get linked titles and only verified GitHub logins', () => {
  const commits = [
    { sha: 'abcdef0123', commit: { message: 'Add undo\n\nBody' }, author: { login: 'dev' } },
    { sha: '9876543210', commit: { message: 'Fix [preview](link)', author: { name: 'Private', email: 'private@example.org' } }, author: null },
  ]
  const notes = summary(commits, 'sample/repo')
  assert.ok(notes.startsWith("## What's Changed\n\n"))
  assert.ok(notes.includes('Add undo by @dev in [abcdef0](https://github.com/sample/repo/commit/abcdef0123)'))
  assert.ok(notes.includes('Fix \\[preview\\]\\(link\\) in [9876543]'))
  assert.doesNotMatch(notes, /Body|Private|private@example.org/)
  assert.equal(summary([], 'sample/repo'), '')
})
