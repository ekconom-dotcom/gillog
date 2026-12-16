function dayKey(d) { return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
function weekKeys(d) { const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() - ((d.getDay()+6)%7)); return Array.from({length:7},(_,i)=>dayKey(new Date(monday.getFullYear(), monday.getMonth(), monday.getDate()+i))); }
// A new week starts on Monday: earlier orbs move to hist (kept for the future library), a full week is sealed.
function rollWeek(page, today) {
  const wk = weekKeys(today);
  page.hist = (page.hist || []).concat(page.days.filter(o => !wk.includes(o.date)));
  page.past = page.hist.length;
  page.days = page.days.filter(o => wk.includes(o.date));
  page.phase = page.days.length >= 7 ? 'sealed' : 'idle';
  return page;
}
if (typeof module !== 'undefined') module.exports = { dayKey, weekKeys, rollWeek };
