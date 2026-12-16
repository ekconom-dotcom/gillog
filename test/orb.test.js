const test = require('node:test');
const assert = require('node:assert');
const { dayKey, weekKeys, rollWeek } = require('../orb.js');

test('dayKey uses the local date', () => {
  assert.strictEqual(dayKey(new Date(2026, 0, 5, 0, 30)), '2026-01-05');
});

test('weekKeys runs Monday to Sunday, across a month end', () => {
  const w = weekKeys(new Date(2026, 11, 16)); // Wednesday
  assert.deepStrictEqual([w[0], w[6]], ['2026-12-14', '2026-12-20']);
  assert.strictEqual(weekKeys(new Date(2026, 11, 20))[0], '2026-12-14'); // Sunday stays in the same week
  assert.deepStrictEqual(weekKeys(new Date(2026, 11, 31)).slice(3, 5), ['2026-12-31', '2027-01-01']);
});

test('rollWeek keeps last week in hist and starts the new week empty', () => {
  const page = { days: [{ date: '2026-12-13', wall: '야근' }, { date: '2026-12-14' }], phase: 'idle' };
  rollWeek(page, new Date(2026, 11, 16));
  assert.deepStrictEqual(page.days.map(o => o.date), ['2026-12-14']);
  assert.deepStrictEqual(page.hist, [{ date: '2026-12-13', wall: '야근' }]);
  assert.strictEqual(page.past, 1);
  rollWeek(page, new Date(2026, 11, 21)); // next Monday
  assert.deepStrictEqual([page.days.length, page.past], [0, 2]);
});

test('rollWeek seals a full week and reopens it the next Monday', () => {
  const page = { days: weekKeys(new Date(2026, 11, 16)).map(date => ({ date })) };
  assert.strictEqual(rollWeek(page, new Date(2026, 11, 20)).phase, 'sealed');
  assert.strictEqual(rollWeek(page, new Date(2026, 11, 21)).phase, 'idle');
});
