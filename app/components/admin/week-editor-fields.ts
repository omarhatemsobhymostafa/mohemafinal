import type { PregnancyWeek } from "../../lib/api/types";

export type WeekFieldName = Exclude<
  keyof PregnancyWeek,
  "_id" | "weekNumber"
>;

export const WEEK_EDITOR_FIELDS: Array<{
  name: WeekFieldName;
  label: string;
  hint: string;
  icon: string;
  rows: number;
}> = [
  {
    name: "babySize",
    label: "حجم الجنين",
    hint: "الحجم والتشبيه المناسب لهذا الأسبوع",
    icon: "straighten",
    rows: 3,
  },
  {
    name: "babyLooks",
    label: "تطور طفلك",
    hint: "التغيرات والنمو الذي يحدث للجنين",
    icon: "child_friendly",
    rows: 6,
  },
  {
    name: "WhappenInBody",
    label: "جسمك هذا الأسبوع",
    hint: "التغيرات الجسدية التي قد تلاحظها الأم",
    icon: "woman",
    rows: 6,
  },
  {
    name: "sympotyms",
    label: "الأعراض",
    hint: "الأعراض الشائعة والنصائح المرتبطة بها",
    icon: "healing",
    rows: 5,
  },
  {
    name: "option1",
    label: "نصيحة إضافية",
    hint: "معلومة أو نصيحة اختيارية تظهر في صفحة الأسبوع",
    icon: "lightbulb",
    rows: 4,
  },
  {
    name: "option2",
    label: "نصيحة إضافية",
    hint: "محتوى اختياري آخر، اتركيه فارغاً إذا لم تحتاجيه",
    icon: "lightbulb",
    rows: 4,
  },
];
