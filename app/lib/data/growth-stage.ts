import type { GrowthStage } from "../api/types";

const arabicOrdinals = [
  "الأول",
  "الثاني",
  "الثالث",
  "الرابع",
  "الخامس",
  "السادس",
  "السابع",
  "الثامن",
  "التاسع",
  "العاشر",
  "الحادي عشر",
  "الثاني عشر",
  "الثالث عشر",
  "الرابع عشر",
  "الخامس عشر",
  "السادس عشر",
  "السابع عشر",
  "الثامن عشر",
  "التاسع عشر",
  "العشرون",
  "الحادي والعشرون",
  "الثاني والعشرون",
  "الثالث والعشرون",
];

const ordinalNumbers = new Map(
  arabicOrdinals.map((ordinal, index) => [ordinal, index + 1]),
);

function normalizeDigits(value: string) {
  return value.replace(/[٠-٩]/g, (digit) =>
    String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)),
  );
}

function extractNumber(value: string) {
  const match = normalizeDigits(value).match(/\d+/);
  return match ? Number(match[0]) : undefined;
}

function getOrdinal(value: string) {
  const number = extractNumber(value);
  if (number) return arabicOrdinals[number - 1] ?? String(number);

  const normalized = value.trim().replace(/[،(].*$/, "").trim();
  return ordinalNumbers.has(normalized) ? normalized : "";
}

function getStagePeriodNumber(stage: GrowthStage) {
  const number = extractNumber(stage.monthWeek);
  if (number) return number;

  for (const [ordinal, ordinalNumber] of ordinalNumbers) {
    if (stage.monthWeek.includes(ordinal)) return ordinalNumber;
  }
  return undefined;
}

function getYearNumber(year: string) {
  const match = normalizeDigits(year).match(/year\s*(\d+)/i);
  return match ? Number(match[1]) : 0;
}

function isTimeUnit(value: string, units: string[]) {
  const normalized = value.toLowerCase();
  return units.some((unit) => normalized.includes(unit));
}

export function getGrowthStageLabel(stage: GrowthStage) {
  const unit = stage.timeUnit;
  const monthWeek = stage.monthWeek.trim();

  if (isTimeUnit(unit, ["أسبوع", "اسبوع", "أسابيع", "اسابيع", "week"])) {
    const ordinal = getOrdinal(monthWeek);
    return ordinal ? `الأسبوع ${ordinal}` : monthWeek;
  }

  if (isTimeUnit(unit, ["شهر", "شهور", "أشهر", "اشهر", "month"])) {
    const ordinal = getOrdinal(monthWeek);
    const monthLabel = ordinal ? `الشهر ${ordinal}` : monthWeek;
    const yearNumber = getYearNumber(stage.year);
    return yearNumber > 0
      ? `عام ${yearNumber} · ${monthLabel}`
      : monthLabel;
  }

  if (isTimeUnit(unit, ["سنة", "سنوات", "عام", "أعوام", "year"])) {
    const yearNumber =
      getYearNumber(stage.year) || extractNumber(monthWeek) || 0;
    return yearNumber > 0 ? `عام ${yearNumber}` : monthWeek;
  }

  return monthWeek || stage.levelTitle;
}

export function getGrowthStageGroupLabel(stage: GrowthStage) {
  if (
    isTimeUnit(stage.timeUnit, [
      "أسبوع",
      "اسبوع",
      "أسابيع",
      "اسابيع",
      "week",
    ])
  ) {
    return "الأسابيع";
  }
  if (isTimeUnit(stage.timeUnit, ["سنة", "سنوات", "عام", "أعوام", "year"])) {
    return "الأعوام";
  }

  const yearNumber = getYearNumber(stage.year);
  return yearNumber > 0 ? `عام ${yearNumber}` : "الشهور الأولى";
}

export function getGrowthStageForAge(
  birthDate: string,
  stages: GrowthStage[],
  referenceDate = new Date(),
) {
  const birth = new Date(birthDate);
  if (Number.isNaN(birth.getTime()) || stages.length === 0) return null;

  const ageInDays = Math.floor(
    (Date.UTC(
      referenceDate.getUTCFullYear(),
      referenceDate.getUTCMonth(),
      referenceDate.getUTCDate(),
    ) -
      Date.UTC(birth.getUTCFullYear(), birth.getUTCMonth(), birth.getUTCDate())) /
      86_400_000,
  );
  if (ageInDays < 0) return null;

  const weeks = stages.filter((stage) =>
    isTimeUnit(stage.timeUnit, [
      "أسبوع",
      "اسبوع",
      "أسابيع",
      "اسابيع",
      "week",
    ]),
  );
  if (ageInDays < weeks.length * 7 && weeks.length > 0) {
    return weeks[Math.floor(ageInDays / 7)] ?? weeks[weeks.length - 1];
  }

  let ageInMonths =
    (referenceDate.getUTCFullYear() - birth.getUTCFullYear()) * 12 +
    referenceDate.getUTCMonth() -
    birth.getUTCMonth();
  if (referenceDate.getUTCDate() < birth.getUTCDate()) ageInMonths -= 1;

  const months = stages.filter((stage) =>
    isTimeUnit(stage.timeUnit, ["شهر", "شهور", "أشهر", "اشهر", "month"]),
  );
  const years = stages.filter((stage) =>
    isTimeUnit(stage.timeUnit, ["سنة", "سنوات", "عام", "أعوام", "year"]),
  );

  const periodStages = ageInMonths < 24 ? months : years;
  const periodNumber =
    ageInMonths < 24
      ? Math.max(ageInMonths, 1)
      : Math.min(Math.floor(ageInMonths / 12), 6);
  const matchingStage = periodStages.find(
    (stage) => getStagePeriodNumber(stage) === periodNumber,
  );
  if (matchingStage) return matchingStage;

  return (
    periodStages
      .filter((stage) => {
        const stageNumber = getStagePeriodNumber(stage);
        return stageNumber !== undefined && stageNumber <= periodNumber;
      })
      .at(-1) ?? null
  );
}
