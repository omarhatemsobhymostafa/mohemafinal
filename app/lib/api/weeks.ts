import { apiRequest } from "./client";
import type { PregnancyWeek } from "./types";

export function getWeeks(): Promise<PregnancyWeek[]> {
  return apiRequest<PregnancyWeek[]>("/api/v1/weeks");
}

export async function updateWeek(
  weekNumber: string,
  week: PregnancyWeek,
): Promise<PregnancyWeek> {
  const weekContent = { ...week };
  // The backend accepts editable fields only; its database id is read-only.
  delete weekContent._id;

  return apiRequest<PregnancyWeek>(`/api/v1/weeks/${weekNumber}`, {
    method: "PATCH",
    body: JSON.stringify(weekContent),
  });
}
