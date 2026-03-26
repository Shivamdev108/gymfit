export function groupCheckInsByDay(checkIns, days = 14) {
  const now = new Date();
  const start = new Date(now);
  start.setDate(start.getDate() - (days - 1));
  start.setHours(0, 0, 0, 0);

  const map = new Map();
  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const key = d.toISOString().slice(0, 10);
    map.set(key, 0);
  }

  for (const c of checkIns) {
    const key = new Date(c.occurredAt).toISOString().slice(0, 10);
    if (map.has(key)) map.set(key, map.get(key) + 1);
  }

  return Array.from(map.entries()).map(([date, count]) => ({
    date,
    label: new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    count,
  }));
}

export function planDistribution(members) {
  const map = new Map();
  for (const m of members) {
    const key = m.planName || 'Unknown';
    map.set(key, (map.get(key) || 0) + 1);
  }
  return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
}

