// Lunar cycle data for 2025-2028
// Each entry: { moon: name, year, newMoonStart: "YYYY-MM-DD", fullMoon: "YYYY-MM-DD", newMoonEnd: "YYYY-MM-DD" }
// newMoonStart = start of this lunar cycle, newMoonEnd = start of next cycle (exclusive end)

export const LUNAR_CYCLES = [
  // 2025
  { moon: "Wolf Moon",     year: 2025, newMoonStart: "2024-12-30", fullMoon: "2025-01-13", newMoonEnd: "2025-01-29" },
  { moon: "Snow Moon",     year: 2025, newMoonStart: "2025-01-29", fullMoon: "2025-02-12", newMoonEnd: "2025-02-27" },
  { moon: "Worm Moon",     year: 2025, newMoonStart: "2025-02-27", fullMoon: "2025-03-14", newMoonEnd: "2025-03-29" },
  { moon: "Pink Moon",     year: 2025, newMoonStart: "2025-03-29", fullMoon: "2025-04-13", newMoonEnd: "2025-04-27" },
  { moon: "Flower Moon",   year: 2025, newMoonStart: "2025-04-27", fullMoon: "2025-05-12", newMoonEnd: "2025-05-26" },
  { moon: "Strawberry Moon",year: 2025, newMoonStart: "2025-05-26", fullMoon: "2025-06-11", newMoonEnd: "2025-06-25" },
  { moon: "Buck Moon",     year: 2025, newMoonStart: "2025-06-25", fullMoon: "2025-07-10", newMoonEnd: "2025-07-24" },
  { moon: "Sturgeon Moon", year: 2025, newMoonStart: "2025-07-24", fullMoon: "2025-08-09", newMoonEnd: "2025-08-23" },
  { moon: "Harvest Moon",  year: 2025, newMoonStart: "2025-08-23", fullMoon: "2025-09-07", newMoonEnd: "2025-09-21" },
  { moon: "Hunter's Moon", year: 2025, newMoonStart: "2025-09-21", fullMoon: "2025-10-07", newMoonEnd: "2025-10-21" },
  { moon: "Beaver Moon",   year: 2025, newMoonStart: "2025-10-21", fullMoon: "2025-11-05", newMoonEnd: "2025-11-20" },
  { moon: "Cold Moon",     year: 2025, newMoonStart: "2025-11-20", fullMoon: "2025-12-04", newMoonEnd: "2025-12-20" },
  // 2026
  { moon: "Wolf Moon",     year: 2026, newMoonStart: "2025-12-20", fullMoon: "2026-01-03", newMoonEnd: "2026-01-18" },
  { moon: "Snow Moon",     year: 2026, newMoonStart: "2026-01-18", fullMoon: "2026-02-01", newMoonEnd: "2026-02-17" },
  { moon: "Worm Moon",     year: 2026, newMoonStart: "2026-02-17", fullMoon: "2026-03-03", newMoonEnd: "2026-03-19" },
  { moon: "Pink Moon",     year: 2026, newMoonStart: "2026-03-19", fullMoon: "2026-04-01", newMoonEnd: "2026-04-17" },
  { moon: "Flower Moon",   year: 2026, newMoonStart: "2026-04-17", fullMoon: "2026-05-01", newMoonEnd: "2026-05-16" },
  { moon: "Strawberry Moon",year: 2026, newMoonStart: "2026-05-16", fullMoon: "2026-05-31", newMoonEnd: "2026-06-15" },
  { moon: "Buck Moon",     year: 2026, newMoonStart: "2026-06-15", fullMoon: "2026-06-29", newMoonEnd: "2026-07-14" },
  { moon: "Sturgeon Moon", year: 2026, newMoonStart: "2026-07-14", fullMoon: "2026-07-29", newMoonEnd: "2026-08-12" },
  { moon: "Harvest Moon",  year: 2026, newMoonStart: "2026-08-12", fullMoon: "2026-08-28", newMoonEnd: "2026-09-11" },
  { moon: "Hunter's Moon", year: 2026, newMoonStart: "2026-09-11", fullMoon: "2026-09-27", newMoonEnd: "2026-10-10" },
  { moon: "Beaver Moon",   year: 2026, newMoonStart: "2026-10-10", fullMoon: "2026-10-26", newMoonEnd: "2026-11-09" },
  { moon: "Cold Moon",     year: 2026, newMoonStart: "2026-11-09", fullMoon: "2026-11-24", newMoonEnd: "2026-12-09" },
  // 2027
  { moon: "Wolf Moon",     year: 2027, newMoonStart: "2026-12-09", fullMoon: "2026-12-23", newMoonEnd: "2027-01-07" },
  { moon: "Snow Moon",     year: 2027, newMoonStart: "2027-01-07", fullMoon: "2027-01-22", newMoonEnd: "2027-02-06" },
  { moon: "Worm Moon",     year: 2027, newMoonStart: "2027-02-06", fullMoon: "2027-02-20", newMoonEnd: "2027-03-08" },
  { moon: "Pink Moon",     year: 2027, newMoonStart: "2027-03-08", fullMoon: "2027-03-22", newMoonEnd: "2027-04-06" },
  { moon: "Flower Moon",   year: 2027, newMoonStart: "2027-04-06", fullMoon: "2027-04-20", newMoonEnd: "2027-05-06" },
  { moon: "Strawberry Moon",year: 2027, newMoonStart: "2027-05-06", fullMoon: "2027-05-20", newMoonEnd: "2027-06-04" },
  { moon: "Buck Moon",     year: 2027, newMoonStart: "2027-06-04", fullMoon: "2027-06-18", newMoonEnd: "2027-07-04" },
  { moon: "Sturgeon Moon", year: 2027, newMoonStart: "2027-07-04", fullMoon: "2027-07-18", newMoonEnd: "2027-08-02" },
  { moon: "Harvest Moon",  year: 2027, newMoonStart: "2027-08-02", fullMoon: "2027-08-17", newMoonEnd: "2027-08-31" },
  { moon: "Hunter's Moon", year: 2027, newMoonStart: "2027-08-31", fullMoon: "2027-09-15", newMoonEnd: "2027-09-30" },
  { moon: "Beaver Moon",   year: 2027, newMoonStart: "2027-09-30", fullMoon: "2027-10-15", newMoonEnd: "2027-10-29" },
  { moon: "Cold Moon",     year: 2027, newMoonStart: "2027-10-29", fullMoon: "2027-11-13", newMoonEnd: "2027-11-28" },
  // 2028
  { moon: "Wolf Moon",     year: 2028, newMoonStart: "2027-11-28", fullMoon: "2027-12-13", newMoonEnd: "2027-12-27" },
  { moon: "Snow Moon",     year: 2028, newMoonStart: "2027-12-27", fullMoon: "2028-01-12", newMoonEnd: "2028-01-26" },
  { moon: "Worm Moon",     year: 2028, newMoonStart: "2028-01-26", fullMoon: "2028-02-10", newMoonEnd: "2028-02-25" },
  { moon: "Pink Moon",     year: 2028, newMoonStart: "2028-02-25", fullMoon: "2028-03-11", newMoonEnd: "2028-03-26" },
  { moon: "Flower Moon",   year: 2028, newMoonStart: "2028-03-26", fullMoon: "2028-04-10", newMoonEnd: "2028-04-24" },
  { moon: "Strawberry Moon",year: 2028, newMoonStart: "2028-04-24", fullMoon: "2028-05-10", newMoonEnd: "2028-05-23" },
  { moon: "Buck Moon",     year: 2028, newMoonStart: "2028-05-23", fullMoon: "2028-06-08", newMoonEnd: "2028-06-22" },
  { moon: "Sturgeon Moon", year: 2028, newMoonStart: "2028-06-22", fullMoon: "2028-07-07", newMoonEnd: "2028-07-21" },
  { moon: "Harvest Moon",  year: 2028, newMoonStart: "2028-07-21", fullMoon: "2028-08-05", newMoonEnd: "2028-08-19" },
  { moon: "Hunter's Moon", year: 2028, newMoonStart: "2028-08-19", fullMoon: "2028-09-03", newMoonEnd: "2028-09-18" },
  { moon: "Beaver Moon",   year: 2028, newMoonStart: "2028-09-18", fullMoon: "2028-10-03", newMoonEnd: "2028-10-17" },
  { moon: "Cold Moon",     year: 2028, newMoonStart: "2028-10-17", fullMoon: "2028-11-01", newMoonEnd: "2028-11-16" },
];

export const MOON_NAMES = [
  "Wolf Moon", "Snow Moon", "Worm Moon", "Pink Moon", "Flower Moon",
  "Strawberry Moon", "Buck Moon", "Sturgeon Moon", "Harvest Moon",
  "Hunter's Moon", "Beaver Moon", "Cold Moon"
];

// Get the lunar cycle data for a given moon name + year
export function getLunarCycle(moonName, year) {
  return LUNAR_CYCLES.find(c => c.moon === moonName && c.year === year);
}

// Format a date string like "February 17th"
export function formatLunarDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T12:00:00');
  const month = d.toLocaleString('en-US', { month: 'long' });
  const day = d.getDate();
  const suffix = [11,12,13].includes(day) ? 'th' 
    : day % 10 === 1 ? 'st' 
    : day % 10 === 2 ? 'nd' 
    : day % 10 === 3 ? 'rd' : 'th';
  return `${month} ${day}${suffix}`;
}

// Get a display string for the full lunar cycle range
export function getLunarCycleLabel(moonName, year) {
  const cycle = getLunarCycle(moonName, year);
  if (!cycle) return '';
  return `${formatLunarDate(cycle.newMoonStart)} – ${formatLunarDate(cycle.newMoonEnd)}, ${year}`;
}

// Find the current lunar cycle based on today's date
export function getCurrentLunarCycle() {
  const today = new Date().toISOString().split('T')[0];
  return LUNAR_CYCLES.find(c => today >= c.newMoonStart && today < c.newMoonEnd);
}