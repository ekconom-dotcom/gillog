const test = require('node:test');
const assert = require('node:assert');
const { dayKey, weekKeys, orbKind } = require('../orb.js');

test('dayKey uses the local date', () => {
  assert.strictEqual(dayKey(new Date(2026, 0, 5, 0, 30)), '2026-01-05');
});

test('weekKeys runs Monday to Sunday, across a month end', () => {
  const w = weekKeys(new Date(2026, 11, 16)); // Wednesday
  assert.deepStrictEqual([w[0], w[6]], ['2026-12-14', '2026-12-20']);
  assert.strictEqual(weekKeys(new Date(2026, 11, 20))[0], '2026-12-14'); // Sunday stays in the same week
  assert.deepStrictEqual(weekKeys(new Date(2026, 11, 31)).slice(3, 5), ['2026-12-31', '2027-01-01']);
});

test('orbKind', () => {
  const done = { tasks: [{ done: true }, { done: true }] };
  const half = { tasks: [{ done: true }, { done: false }] };
  assert.strictEqual(orbKind(undefined, false), 'empty');
  assert.strictEqual(orbKind(done, false), 'color');
  assert.strictEqual(orbKind(half, true), 'open');
  assert.strictEqual(orbKind(half, false), 'pearl');
});
