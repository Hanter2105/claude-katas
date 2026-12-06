// Zählt die Werktage (Mo–Fr, ohne Feiertage) nach heute bis einschließlich `date`.
// `holidays`: Liste von Date-Objekten; nur der Kalendertag zählt, nicht die Uhrzeit.
export function workdaysUntil(date, holidays = []) {
  const dayKey = (d) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  const holidayKeys = new Set(holidays.map(dayKey));

  const day = new Date();
  day.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);

  let count = 0;
  while (day < target) {
    day.setDate(day.getDate() + 1);
    const weekday = day.getDay();
    const isWeekend = weekday === 0 || weekday === 6;
    if (!isWeekend && !holidayKeys.has(dayKey(day))) count++;
  }
  return count;
}
