export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: "mom" | "doctor" | "admin";
};

export type Pregnancy = {
  lastPeriodDate: string;
  dueDate: string;
  currentWeek: number;
  currentDay: number;
};

export type ChildGrowthData = {
  id: number;
  year: string;
  monthWeek: string;
  timeUnit: string;
  levelTitle: string;
  intro?: string;
  physicalUpgrade?: string;
  sensoryUpgrade?: string;
  socialUpgrade?: string;
  growth?: string;
  breastfeeding?: string;
  sleeping?: string;
  recommendedActivity?: string;
  health?: string;
  care?: string;
  faqs?: string;
  finalMessage?: string;
};

export type TrackedChild = {
  _id: string;
  name: string;
  birthDate: string;
  growthData?: ChildGrowthData | null;
};

export type ChildDevelopmentStage = ChildGrowthData & {
  stageName: string;
  ageLabel: string;
};

export type PregnancyWeek = {
  _id?: string;
  weekNumber: string;
  babySize: string;
  WhappenInBody: string;
  sympotyms: string;
  babyLooks: string;
  option1?: string;
  option2?: string;
};
