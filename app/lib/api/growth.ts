import { apiRequest } from "./client";
import type { GrowthStage } from "./types";

type ApiGrowthRecord = Record<string, unknown>;

// Some existing server records use these legacy misspellings, so normalize
// them here instead of changing the public API or losing the stored content.
const growthFields: { name: string; responseKeys: string[] }[] = [
  { name: "intro", responseKeys: ["intro"] },
  { name: "physicalUpgrade", responseKeys: ["physicalUpgrade", "physical-upgrade"] },
  {
    name: "sensoryUpgrade",
    responseKeys: ["sensoryUpgrade", "sensory-upgrade", "sensoryUpdrage"],
  },
  {
    name: "socialUpgrade",
    responseKeys: ["socialUpgrade", "social-upgrade", "scoialUpgrade"],
  },
  { name: "growth", responseKeys: ["growth"] },
  { name: "breastfeeding", responseKeys: ["breastfeeding"] },
  { name: "sleeping", responseKeys: ["sleeping"] },
  {
    name: "recommendedActivity",
    responseKeys: ["recommendedActivity", "recommended-activity", "recommendedActivities"],
  },
  { name: "health", responseKeys: ["health"] },
  { name: "care", responseKeys: ["care"] },
  { name: "faqs", responseKeys: ["faqs"] },
  { name: "finalMessage", responseKeys: ["finalMessage", "final-message"] },
];

function readOptionalString(record: ApiGrowthRecord, ...keys: string[]) {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string") return value;
  }
  return undefined;
}

function readRequiredString(record: ApiGrowthRecord, ...keys: string[]) {
  const value = readOptionalString(record, ...keys);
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
    monthWeek: readRequiredString(
      record,
      "monthWeek",
      "month-week",
      "monthWeak",
    ),
    timeUnit: readRequiredString(record, "timeUnit", "time-unit"),
    timeGroup: readRequiredString(record, "timeGroup", "time-group"),
    levelTitle: readRequiredString(record, "levelTitle", "level-title"),
  };

  for (const { name, responseKeys } of growthFields) {
    const field = readOptionalString(record, ...responseKeys);
    if (field !== undefined) {
      Object.assign(stage, { [name]: field });
    }
  }

  return stage;
}

export async function getGrowthStages(): Promise<GrowthStage[]> {
  const payload = await apiRequest<unknown>("/api/v1/growth", {
    cache: "no-store",
  });
  return normalizeGrowthStages(payload);
}

export async function getGrowthStagesByTimeGroup(
  timeGroup: string,
): Promise<GrowthStage[]> {
  const payload = await apiRequest<unknown>(
    `/api/v1/growth/timeGroup/${encodeURIComponent(timeGroup)}`,
    { cache: "no-store" },
  );
  return normalizeGrowthStages(payload);
}

function normalizeGrowthStages(payload: unknown): GrowthStage[] {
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
