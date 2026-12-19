import test from 'node:test'
import assert from 'node:assert/strict'
import { getCoverDiameter, mod, shortestOffset, clamp, drumPosition } from '../lib/interaction-math.ts'

test('origin fill covers every corner from center, edge and outlying pointer positions', () => {
  for (const [width, height] of [[48, 48], [280, 52], [600, 90]]) {
    for (const [x, y] of [[0, 0], [width / 2, height / 2], [width, height], [-2, height + 2]]) {
      const radius = getCoverDiameter(width, height, x, y) / 2
      for (const [cx, cy] of [[0, 0], [width, 0], [0, height], [width, height]]) {
        assert.ok(Math.hypot(cx - x, cy - y) <= radius)
      }
    }
  }
})

test('drum geometry wraps indices in both directions and takes the short route', () => {
  assert.equal(mod(-1, 5), 4)
  assert.equal(mod(11, 5), 1)
  assert.equal(mod(0, 0), 0)
  assert.equal(shortestOffset(4, 0, 5), -1)
  assert.equal(shortestOffset(0, 4, 5), 1)
  assert.equal(shortestOffset(2, 7, 5), 0)
  assert.equal(clamp(100, -3, 3), 3)
  assert.equal(clamp(-100, -3, 3), -3)
})

test('native drum scrolling is continuous, reversible and bounded at the page exits', () => {
  assert.equal(drumPosition(-200, 2000, 5), 0)
  assert.equal(drumPosition(0, 2000, 5), 0)
  assert.equal(drumPosition(125, 2000, 5), 0.25)
  assert.equal(drumPosition(1000, 2000, 5), 2)
  assert.equal(drumPosition(2000, 2000, 5), 4)
  assert.equal(drumPosition(3000, 2000, 5), 4)
  assert.deepEqual([2000, 1500, 1000, 500, 0].map(offset => drumPosition(offset, 2000, 5)), [4, 3, 2, 1, 0])
  assert.equal(drumPosition(500, 0, 5), 0)
  assert.equal(drumPosition(500, 2000, 1), 0)
  assert.equal(drumPosition(500, 2000, 0), 0)
})
