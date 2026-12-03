// Zählt die Werktage (Mo–Fr) nach heute bis einschließlich `date`.
export function workdaysUntil(date) {
  const day = new Date();
  day.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);

  let count = 0;
  while (day < target) {
    day.setDate(day.getDate() + 1);
    const weekday = day.getDay();
    if (weekday !== 0 && weekday !== 6) count++;
  }
  return count;
}
