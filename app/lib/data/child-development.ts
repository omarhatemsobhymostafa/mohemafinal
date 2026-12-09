import stages from "./child-development.json";
import type { ChildDevelopmentStage } from "../api/types";

export const childDevelopmentStages: ChildDevelopmentStage[] = stages;

export function getChildDevelopmentStageLabel(stage: ChildDevelopmentStage) {
  const yearLabel =
    stage.year !== "سنة 0" && !stage.monthWeek.startsWith("السنة ")
      ? stage.year
      : "";

  return [stage.monthWeek, yearLabel].filter(Boolean).join(" · ");
}

export function getChildDevelopmentStageForAge(
  birthDate: string,
  referenceDate = new Date(),
) {
  const birth = new Date(birthDate);
  if (Number.isNaN(birth.getTime())) {
    return childDevelopmentStages[0];
  }

  const ageInDays = Math.floor(
    (Date.UTC(
      referenceDate.getUTCFullYear(),
      referenceDate.getUTCMonth(),
      referenceDate.getUTCDate(),
    ) -
      Date.UTC(birth.getUTCFullYear(), birth.getUTCMonth(), birth.getUTCDate())) /
      86_400_000,
  );
  if (ageInDays < 0) return childDevelopmentStages[0];

  let ageInMonths =
    (referenceDate.getUTCFullYear() - birth.getUTCFullYear()) * 12 +
    referenceDate.getUTCMonth() -
    birth.getUTCMonth();
  if (referenceDate.getUTCDate() < birth.getUTCDate()) ageInMonths -= 1;

  let stageId: number;
  if (ageInMonths <= 0) {
    stageId = Math.min(Math.floor(ageInDays / 7) + 1, 3);
  } else if (ageInMonths <= 23) {
    stageId = ageInMonths + 3;
  } else if (ageInMonths <= 35) {
    stageId = ageInMonths === 24 ? 27 : 28;
  } else {
    stageId = Math.min(Math.floor(ageInMonths / 12) + 26, 32);
  }

  const stage = childDevelopmentStages.find((item) => item.id === stageId);
  if (!stage) {
    throw new Error(`Missing child development stage ${stageId}.`);
  }
  return stage;
}
