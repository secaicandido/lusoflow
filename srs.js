// Date-only adaptive repetition. All state is derived from completed sessions;
// old exports, reviews, XP, lesson identifiers and cloud merge remain compatible.
const reviewIntervals = [0, 1, 3, 7, 14, 30, 60, 90]
const reviewFactors = [1, 0.8, 0.65, 0.5, 0.4]
const reviewOrdinal = date => Date.parse(date + 'T00:00:00Z') / 86400000
const reviewDate = ordinal => new Date(ordinal * 86400000).toISOString().slice(0, 10)

function reviewSchedule(logs, today = day()) {
  const now = reviewOrdinal(today), states = new Map()
  // Date sorting is stable: legacy same-day events keep their persisted order.
  // Future-dated sessions do not advance today's schedule.
  const ordered = logs.map((log, order) => ({log, order, date:reviewOrdinal(log.date)}))
    .filter(x => Number.isFinite(x.date) && x.date <= now)
    .sort((a,b) => a.date-b.date || a.order-b.order)
  let sequence = 0
  for (const {log, date} of ordered) {
    for (const {k, ok} of log.answers) {
      let s = states.get(k)
      if (!s) s = {k, stage:0, difficulty:0, interval:0, due:date,
        last:date, lastMiss:null, failed:false, sequence:0}
      if (!ok) {
        // A missed expression is due now. Repeated errors on one date count once.
        if (s.lastMiss !== date) s.difficulty = Math.min(4, s.difficulty + 1)
        s.lastMiss = date
        s.stage = 0
        s.interval = 0
        s.due = date
        s.failed = true
      } else if (date >= s.due) {
        // A correct early answer does not postpone the due date or increase stage.
        // After an error, a successful same-day retry restarts at one day.
        s.stage = Math.min(reviewIntervals.length - 1, s.stage + 1)
        if (s.stage >= 3 && s.difficulty > 0) s.difficulty--
        s.interval = Math.max(1, Math.floor(reviewIntervals[s.stage] * reviewFactors[s.difficulty]))
        s.due = date + s.interval
        s.failed = false
      }
      s.last = date
      s.sequence = sequence++
      states.set(k, s)
    }
  }
  const queue = [...states.values()].filter(s => s.due <= now).sort((a,b) =>
    // Rotate already-attempted-today items behind untouched due items.
    (a.last===now)-(b.last===now) ||
    (a.last===now && b.last===now ? a.sequence-b.sequence : 0) || a.due-b.due ||
    Number(b.failed)-Number(a.failed) || b.difficulty-a.difficulty ||
    a.stage-b.stage || a.sequence-b.sequence || a.k-b.k)
  const scheduled = [...states.values()].filter(s => s.due > now)
  return {states, queue, scheduled:scheduled.length,
    stable:scheduled.filter(s => s.interval >= 14).length,
    difficult:[...states.values()].filter(s => s.failed || s.difficulty >= 2).length,
    next:scheduled.length ? reviewDate(Math.min(...scheduled.map(s=>s.due))) : null}
}

// Recognition first, then progressively more demanding recall.
// Beginners retain the recognition-only practice modes.
function reviewMode(item, position, state) {
  if (lessons[item.id].level === levels[0]) return [0,1,2,0,1][position % 5]
  if (!state || state.failed || state.stage === 0) return 1
  if (state.stage === 1) return item.key % 2 ? 0 : 2
  if (state.stage === 2 && new Set(item.pt.split(' ')).size > 1) return 3
  return 4
}

function reviewLabel(state, today = day()) {
  if (!state || state.due <= reviewOrdinal(today)) return 'À revoir aujourd’hui'
  return 'Prochaine révision : ' + reviewDate(state.due).split('-').reverse().join('/')
}
