import type { GrowthStage } from "../../lib/api/types";
import type { WeekEditorMessage } from "./WeekContentEditor";

type GrowthFieldName = Exclude<keyof GrowthStage, "id">;

type GrowthStageEditorProps = {
  stage: GrowthStage;
  isLoading: boolean;
  isSaving: boolean;
  message: WeekEditorMessage | null;
  onFieldChange: (name: GrowthFieldName, value: string) => void;
  onSave: () => void;
};

const GROWTH_EDITOR_FIELDS: {
  name: GrowthFieldName;
  label: string;
  hint: string;
  icon: string;
  rows: number;
  required?: boolean;
}[] = [
  {
    name: "year",
    label: "السنة",
    hint: "مثال: Year 0 أو Year 1",
    icon: "calendar_today",
    rows: 1,
    required: true,
  },
  {
    name: "monthWeek",
    label: "الأسبوع أو الشهر",
    hint: "اكتبي اسم الفترة كما يظهر للمستخدم.",
    icon: "date_range",
    rows: 1,
    required: true,
  },
  {
    name: "timeUnit",
    label: "وحدة الوقت",
    hint: "مثال: أسبوع، شهر، أو سنة.",
    icon: "schedule",
    rows: 1,
    required: true,
  },
  {
    name: "levelTitle",
    label: "عنوان المرحلة",
    hint: "العنوان الرئيسي الذي يصف هذه المرحلة.",
    icon: "title",
    rows: 2,
    required: true,
  },
  {
    name: "intro",
    label: "مقدمة المرحلة",
    hint: "المقدمة التي تظهر في بطاقة الطفل وصفحة المرحلة.",
    icon: "notes",
    rows: 4,
  },
  {
    name: "physicalUpgrade",
    label: "التطور الجسدي",
    hint: "تفاصيل التغيرات الجسدية خلال هذه المرحلة.",
    icon: "accessibility_new",
    rows: 5,
  },
  {
    name: "sensoryUpgrade",
    label: "التطور الحسي",
    hint: "تفاصيل تطور الحواس والاستجابة للمحيط.",
    icon: "visibility",
    rows: 5,
  },
  {
    name: "socialUpgrade",
    label: "التطور الاجتماعي",
    hint: "التفاعل والتواصل الاجتماعي المتوقع.",
    icon: "groups",
    rows: 5,
  },
  {
    name: "growth",
    label: "النمو والتعلم",
    hint: "المهارات والتعلم خلال هذه المرحلة.",
    icon: "trending_up",
    rows: 5,
  },
  {
    name: "breastfeeding",
    label: "الرضاعة والتغذية",
    hint: "إرشادات التغذية المناسبة للعمر.",
    icon: "child_friendly",
    rows: 5,
  },
  {
    name: "sleeping",
    label: "النوم",
    hint: "معلومات وأنماط النوم.",
    icon: "bedtime",
    rows: 5,
  },
  {
    name: "recommendedActivity",
    label: "نشاط مقترح",
    hint: "نشاط مناسب لدعم نمو الطفل.",
    icon: "sports_esports",
    rows: 5,
  },
  {
    name: "health",
    label: "الصحة",
    hint: "معلومات صحية خاصة بهذه المرحلة.",
    icon: "health_and_safety",
    rows: 5,
  },
  {
    name: "care",
    label: "الرعاية والسلامة",
    hint: "نصائح الرعاية والحفاظ على السلامة.",
    icon: "favorite",
    rows: 5,
  },
  {
    name: "faqs",
    label: "الأسئلة الشائعة",
    hint: "أسئلة وإجابات مرتبطة بهذه المرحلة.",
    icon: "quiz",
    rows: 5,
  },
  {
    name: "finalMessage",
    label: "رسالة ختامية",
    hint: "رسالة قصيرة تظهر في نهاية محتوى المرحلة.",
    icon: "auto_awesome",
    rows: 4,
  },
];

export default function GrowthStageEditor({
  stage,
  isLoading,
  isSaving,
  message,
  onFieldChange,
  onSave,
}: GrowthStageEditorProps) {
  return (
    <>
      <section className="mb-4 rounded-2xl border border-[#633642]/60 bg-gradient-to-l from-[#332029] to-[#211f26] p-4 sm:mb-5 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-[#ffb2be]/30 bg-[#40242e] text-[#ffb2be]">
              <span className="material-symbols-outlined text-[25px]">
                child_care
              </span>
            </div>
            <div>
              <p className="text-xs font-medium text-[#bdb5ba]">
                تعديل المرحلة رقم {stage.id}
              </p>
              <h2 className="text-xl font-extrabold text-[#f5eef0]">
                {stage.levelTitle || "مرحلة نمو الطفل"}
              </h2>
            </div>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-xs font-semibold text-emerald-200">
            <span className="size-2 rounded-full bg-emerald-400" />
            يتم الحفظ في قاعدة البيانات
          </span>
        </div>
      </section>

      <section className="min-w-0 rounded-2xl border border-[#302a2d] bg-[#211f26] p-3 sm:p-6">
        <div className="mb-6 flex items-start justify-between gap-3 border-b border-[#302a2d] pb-5">
          <div>
            <p className="text-[11px] font-bold text-[#ffb2be]">
              بيانات مرحلة النمو
            </p>
            <h2 className="mt-1 text-xl font-bold">المحتوى والتفاصيل</h2>
          </div>
          <span className="material-symbols-outlined text-2xl text-[#d6c59d]">
            fact_check
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {GROWTH_EDITOR_FIELDS.map((field) => (
            <label
              key={field.name}
              className={`block ${field.rows > 2 ? "md:col-span-2" : ""}`}
            >
              <span className="mb-2 flex items-center gap-2 text-sm font-bold text-[#f5eef0]">
                <span className="material-symbols-outlined text-lg text-[#ffb2be]">
                  {field.icon}
                </span>
                {field.label}
                {field.required && (
                  <span className="text-xs text-[#ffb2be]">مطلوب</span>
                )}
              </span>
              <span className="mb-2 block text-[11px] text-[#8e878c]">
                {field.hint}
              </span>
              {field.rows === 1 ? (
                <input
                  required={field.required}
                  value={stage[field.name] ?? ""}
                  onChange={(event) =>
                    onFieldChange(field.name, event.target.value)
                  }
                  className="min-h-11 w-full rounded-xl border border-[#302a2d] bg-[#18171c] px-3 py-2.5 text-sm text-[#f5eef0] outline-none transition placeholder:text-[#70696e] focus:border-[#ffb2be]/60 focus:ring-1 focus:ring-[#ffb2be]/20"
                  placeholder="اكتبي هنا..."
                />
              ) : (
                <textarea
                  rows={field.rows}
                  value={stage[field.name] ?? ""}
                  onChange={(event) =>
                    onFieldChange(field.name, event.target.value)
                  }
                  className="w-full resize-y rounded-xl border border-[#302a2d] bg-[#18171c] px-3 py-3 text-sm leading-7 text-[#f5eef0] outline-none transition placeholder:text-[#70696e] focus:border-[#ffb2be]/60 focus:ring-1 focus:ring-[#ffb2be]/20"
                  placeholder="اكتبي محتوى هذا القسم هنا..."
                />
              )}
            </label>
          ))}
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[#302a2d] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p
            aria-live="polite"
            className={`text-sm ${
              message?.type === "error" ? "text-red-300" : "text-[#b9efc5]"
            }`}
          >
            {message?.text}
          </p>
          <button
            type="button"
            onClick={onSave}
            disabled={isSaving || isLoading}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#8c354e] px-5 py-3 text-sm font-bold text-[#fff5f6] transition-colors hover:bg-[#a44760] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-lg">
              {isSaving ? "sync" : "save"}
            </span>
            {isSaving ? "جارٍ حفظ التغييرات..." : "حفظ مرحلة النمو"}
          </button>
        </div>
      </section>
    </>
  );
}
