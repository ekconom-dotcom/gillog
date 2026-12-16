// Date and orb rules, kept apart from the screen so `node --test` can check them.

// Local date as YYYY-MM-DD. toISOString() would give the UTC date: a day behind before 9 AM in Korea.
function dayKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// The 7 day keys, Monday to Sunday, of the calendar week that holds d.
function weekKeys(d) {
  const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => dayKey(new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i)));
}

// Every 주요 done → color orb. Otherwise pearl, but today stays 'open' until midnight.
function orbKind(record, isToday) {
  if (!record) return 'empty';
  if (record.tasks.every((t) => t.done)) return 'color';
  return isToday ? 'open' : 'pearl';
}

if (typeof module !== 'undefined') module.exports = { dayKey, weekKeys, orbKind };
