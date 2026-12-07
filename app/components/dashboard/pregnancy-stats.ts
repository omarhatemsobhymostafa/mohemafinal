export type PregnancyStats = {
  week: number;
  day: number;
  progress: number;
  remainingWeeks: number;
  dueDate: string;
};

export function getPregnancyStats(lastPeriod: string): PregnancyStats | null {
  if (!lastPeriod) return null;

  const periodDate = new Date(`${lastPeriod}T00:00:00`);
  const elapsedDays = Math.max(
    0,
    Math.floor((Date.now() - periodDate.getTime()) / 86400000),
  );
  const week = Math.min(40, Math.floor(elapsedDays / 7) + 1);
  const day = elapsedDays % 7;
  const progress = Math.min(100, Math.round((elapsedDays / 280) * 100));
  const dueDate = new Date(periodDate);

  // The due-date estimate uses the standard 280-day pregnancy calculation.
  dueDate.setDate(dueDate.getDate() + 280);

  return {
    week,
    day,
    progress,
    remainingWeeks: Math.max(0, 40 - Math.floor(elapsedDays / 7)),
    dueDate: dueDate.toLocaleDateString("ar-EG", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
  };
}
