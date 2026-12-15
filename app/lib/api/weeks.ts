import { apiRequest } from "./client";
import type { PregnancyWeek } from "./types";

function getNumericWeekNumber(value: unknown): number {
  const parsed =
    typeof value === "number"
      ? value
      : typeof value === "string" && /^(?:week_)?\d+$/.test(value)
        ? Number(value.replace(/^week_/, ""))
        : Number.NaN;

  if (!Number.isSafeInteger(parsed) || parsed < 1 || parsed > 41) {
    throw new Error("استجابة أسابيع الحمل من الخادم غير صالحة.");
  }

  return parsed;
}

function normalizePregnancyWeek(value: unknown): PregnancyWeek {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error("استجابة أسابيع الحمل من الخادم غير صالحة.");
  }

  const record = value as Record<string, unknown>;
  const text = (key: string) =>
    typeof record[key] === "string" ? record[key] : "";
  const week: PregnancyWeek = {
    weekNumber: `week_${getNumericWeekNumber(record.weekNumber)}`,
    babySize: text("babySize"),
    WhappenInBody: text("WhappenInBody"),
    sympotyms: text("sympotyms"),
    babyLooks: text("babyLooks"),
  };

  if (typeof record._id === "string") week._id = record._id;
  if (typeof record.option1 === "string") week.option1 = record.option1;
  if (typeof record.option2 === "string") week.option2 = record.option2;

  return week;
}

export async function getWeeks(): Promise<PregnancyWeek[]> {
  const result = await apiRequest<unknown>("/api/v1/weeks");
  if (!Array.isArray(result)) {
    throw new Error("استجابة أسابيع الحمل من الخادم غير صالحة.");
  }

  return result.map(normalizePregnancyWeek);
}

export async function updateWeek(
  weekNumber: string,
  week: PregnancyWeek,
): Promise<PregnancyWeek> {
  const numericWeekNumber = getNumericWeekNumber(weekNumber);
  const weekContent = { ...week, weekNumber: numericWeekNumber };
  // The backend accepts editable fields only; its database id is read-only.
  delete weekContent._id;

  const result = await apiRequest<unknown>(
    `/api/v1/weeks/${numericWeekNumber}`,
    {
      method: "PATCH",
      body: JSON.stringify(weekContent),
    },
  );

  return normalizePregnancyWeek(result);
}
