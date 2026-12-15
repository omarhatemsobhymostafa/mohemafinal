import type { PregnancyWeek } from "../../lib/api/types";

export const TRIMESTER_LINKS = [
  { label: "الثلث الأول", week: 4, from: 1, to: 12 },
  { label: "الثلث الثاني", week: 13, from: 13, to: 27 },
  { label: "الثلث الثالث", week: 28, from: 28, to: 41 },
] as const;

export const PREGNANCY_MONTHS = [
  { name: "الشهر الأول", from: 1, to: 4 },
  { name: "الشهر الثاني", from: 5, to: 8 },
  { name: "الشهر الثالث", from: 9, to: 12 },
  { name: "الشهر الرابع", from: 13, to: 16 },
  { name: "الشهر الخامس", from: 17, to: 20 },
  { name: "الشهر السادس", from: 21, to: 24 },
  { name: "الشهر السابع", from: 25, to: 28 },
  { name: "الشهر الثامن", from: 29, to: 32 },
  { name: "الشهر التاسع", from: 33, to: 36 },
  { name: "الشهر العاشر", from: 37, to: 41 },
] as const;

export function getUniqueWeeks(weeks: PregnancyWeek[]): PregnancyWeek[] {
  const uniqueWeeks = new Map<string, PregnancyWeek>();

  for (const week of weeks) {
    if (week.weekNumber && !uniqueWeeks.has(week.weekNumber)) {
      uniqueWeeks.set(week.weekNumber, week);
    }
  }

  return Array.from(uniqueWeeks.values()).sort(
    (first, second) =>
      getWeekNumber(first.weekNumber) - getWeekNumber(second.weekNumber),
  );
}

export function getWeekNumber(weekNumber: string): number {
  return Number(weekNumber.replace("week_", ""));
}
