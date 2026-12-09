import { apiRequest } from "./client";
import type { GrowthStage } from "./types";

type ApiGrowthRecord = Record<string, unknown>;

const growthFields = [
  ["intro", "intro"],
  ["physicalUpgrade", "physical-upgrade"],
  ["sensoryUpgrade", "sensory-upgrade"],
  ["socialUpgrade", "social-upgrade"],
  ["growth", "growth"],
  ["breastfeeding", "breastfeeding"],
  ["sleeping", "sleeping"],
  ["recommendedActivity", "recommended-activity"],
  ["health", "health"],
  ["care", "care"],
  ["faqs", "faqs"],
  ["finalMessage", "final-message"],
] as const;

function readOptionalString(
  record: ApiGrowthRecord,
  camelCaseKey: string,
  dashedKey = camelCaseKey,
) {
  const value = record[camelCaseKey] ?? record[dashedKey];
  if (typeof value === "string") return value;
  return undefined;
}

function readRequiredString(
  record: ApiGrowthRecord,
  camelCaseKey: string,
  dashedKey = camelCaseKey,
) {
  const value = readOptionalString(record, camelCaseKey, dashedKey);
  if (value === undefined) {
    throw new Error("استجابة مراحل نمو الطفل من الخادم غير صالحة.");
  }
  return value;
}

function normalizeGrowthStage(value: unknown): GrowthStage {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error("استجابة مراحل نمو الطفل من الخادم غير صالحة.");
  }

  const record = value as ApiGrowthRecord;
  const id = typeof record.id === "number" ? record.id : Number(record.id);
  if (!Number.isSafeInteger(id) || id < 1) {
    throw new Error("استجابة مراحل نمو الطفل من الخادم غير صالحة.");
  }

  const stage: GrowthStage = {
    id,
    year: readRequiredString(record, "year"),
    monthWeek: readRequiredString(record, "monthWeek", "month-week"),
    timeUnit: readRequiredString(record, "timeUnit", "time-unit"),
    levelTitle: readRequiredString(record, "levelTitle", "level-title"),
  };

  for (const [camelCaseKey, dashedKey] of growthFields) {
    const field = readOptionalString(record, camelCaseKey, dashedKey);
    if (field !== undefined) {
      Object.assign(stage, { [camelCaseKey]: field });
    }
  }

  return stage;
}

export async function getGrowthStages(): Promise<GrowthStage[]> {
  const payload = await apiRequest<unknown>("/api/v1/growth", {
    cache: "no-store",
  });
  if (!Array.isArray(payload)) {
    throw new Error("استجابة مراحل نمو الطفل من الخادم غير صالحة.");
  }

  const stagesById = new Map<number, GrowthStage>();
  for (const stage of payload.map(normalizeGrowthStage)) {
    if (!stagesById.has(stage.id)) {
      stagesById.set(stage.id, stage);
    }
  }

  return [...stagesById.values()].sort((a, b) => a.id - b.id);
}

export async function updateGrowthStage(
  stage: GrowthStage,
): Promise<GrowthStage> {
  const updatedStage = await apiRequest<unknown>(
    `/api/v1/growth/${stage.id}`,
    {
      method: "PATCH",
      body: JSON.stringify(stage),
    },
  );

  return normalizeGrowthStage(updatedStage);
}
