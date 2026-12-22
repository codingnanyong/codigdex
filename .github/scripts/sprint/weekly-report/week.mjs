const DAY = 86_400_000;
const KST_OFFSET = 9 * 3_600_000;

// Shifting by the fixed KST offset lets UTC getters read Korean wall time.
const toKst = (date) => new Date(date.getTime() + KST_OFFSET);
const isoDate = (shifted) => shifted.toISOString().slice(0, 10);

export function kstDate(date) {
  return isoDate(toKst(date));
}

export function kstTimestamp(date) {
  return `${toKst(date).toISOString().slice(0, 19)}+09:00`;
}

export function shortDate(date) {
  return `${date.slice(5, 7)}/${date.slice(8, 10)}`;
}

export function daysBetween(from, to) {
  return Math.round((Date.parse(to) - Date.parse(from)) / DAY);
}

// A scheduled run that GitHub delays past midnight still belongs to the week
// that just ended, until Monday noon.
const LATE_RUN_GRACE = DAY / 2;

export function scheduledWeek(now) {
  const week = currentWeek(now);
  const late = now - week.startsAt < LATE_RUN_GRACE;
  return late ? currentWeek(new Date(week.startsAt - 1)) : week;
}

export function currentWeek(now) {
  const today = kstDate(now);
  const weekday = (new Date(today).getUTCDay() + 6) % 7; // Monday = 0
  const monday = Date.parse(today) - weekday * DAY;
  const thursday = new Date(monday + 3 * DAY);
  const year = thursday.getUTCFullYear();
  const number = Math.ceil(((thursday - Date.UTC(year, 0, 1)) / DAY + 1) / 7);

  return {
    today,
    label: `${year}-W${String(number).padStart(2, "0")}`,
    startDate: isoDate(new Date(monday)),
    endDate: isoDate(new Date(monday + 6 * DAY)),
    startsAt: new Date(monday - KST_OFFSET),
    // Exclusive: the first moment of the next week.
    endsAt: new Date(monday + 7 * DAY - KST_OFFSET),
    reportDueAt: new Date(monday + 6 * DAY + 18 * 3_600_000 - KST_OFFSET),
  };
}
