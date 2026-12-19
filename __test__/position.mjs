import assert from 'node:assert/strict'
import test from 'node:test'
import {positionForLine} from '../src/position.ts'

test('maps context and new lines past deletions and later hunk headers', () => {
  const patch = '@@ -2,2 +2,2 @@\n context\n---old\n+++new\n@@ -10,0 +11 @@\n+more'
  assert.equal(positionForLine(patch, 2), 1)
  assert.equal(positionForLine(patch, 3), 3)
  assert.equal(positionForLine(patch, 11), 5)
})

test('counts no-newline markers as physical rows', () => {
  const patch = '@@ -1 +1 @@\n-old\n\\ No newline at end of file\n+new'
  assert.equal(positionForLine(patch, 1), 3)
})

test('fails closed for deleted lines, lines between hunks and absent patches', () => {
  assert.throws(() => positionForLine('@@ -5 +4,0 @@\n-old', 5))
  assert.throws(() => positionForLine('@@ -1,0 +2 @@\n+value', 99))
  assert.throws(() => positionForLine(undefined, 2))
})
