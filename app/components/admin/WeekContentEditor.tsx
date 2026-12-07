import type { PregnancyWeek } from "../../lib/api/types";
import { WEEK_EDITOR_FIELDS, type WeekFieldName } from "./week-editor-fields";

export type WeekEditorMessage = {
  type: "success" | "error";
  text: string;
};

type WeekContentEditorProps = {
  week: PregnancyWeek;
  selectedWeek: string;
  isLoading: boolean;
  isSaving: boolean;
  message: WeekEditorMessage | null;
  onFieldChange: (name: WeekFieldName, value: string) => void;
  onSave: () => void;
};

export default function WeekContentEditor({
  week,
  selectedWeek,
  isLoading,
  isSaving,
  message,
  onFieldChange,
  onSave,
}: WeekContentEditorProps) {
  return (
    <>
      <section className="mb-4 rounded-2xl border border-[#633642]/60 bg-[#211f26] p-3 sm:mb-5 sm:p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#ffb2be]/30 bg-[#40242e] text-[#ffb2be]">
              <span className="material-symbols-outlined text-[25px]">
                calendar_month
              </span>
            </div>
            <div>
              <p className="text-xs font-medium text-[#8e878c]">
                أنتِ تعدّلين الآن
              </p>
              <h2 className="text-xl font-extrabold text-[#f5eef0]">
                الأسبوع {selectedWeek.replace("week_", "")}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#bdb5ba]">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            المحتوى محفوظ في قاعدة البيانات
          </div>
        </div>
      </section>

      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.6fr)] sm:gap-5">
        <section className="min-w-0 rounded-2xl border border-[#302a2d] bg-[#211f26] p-3 sm:p-6">
          <div className="mb-6 flex items-start justify-between gap-3 border-b border-[#302a2d] pb-5">
            <div>
              <p className="text-[11px] font-bold text-[#ffb2be]">
                بيانات الأسبوع
              </p>
              <h2 className="mt-1 text-xl font-bold">المعلومات الأساسية</h2>
            </div>
            <span className="material-symbols-outlined text-[24px] text-[#d6c59d]">
              fact_check
            </span>
          </div>

          <div className="grid gap-5">
            {WEEK_EDITOR_FIELDS.map((field) => (
              <label key={field.name} className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-bold text-[#f5eef0]">
                  <span className="material-symbols-outlined text-[18px] text-[#ffb2be]">
                    {field.icon}
                  </span>
                  {field.label}
                </span>
                <span className="mb-2 block text-[11px] text-[#8e878c]">
                  {field.hint}
                </span>
                <textarea
                  rows={field.rows}
                  value={week[field.name] || ""}
                  onChange={(event) =>
                    onFieldChange(field.name, event.target.value)
                  }
                  className="w-full resize-y rounded-xl border border-[#302a2d] bg-[#18171c] px-3 py-3 text-sm leading-7 text-[#f5eef0] outline-none transition placeholder:text-[#70696e] focus:border-[#ffb2be]/60 focus:ring-1 focus:ring-[#ffb2be]/20"
                  placeholder="اكتبي محتوى هذا القسم هنا..."
                />
              </label>
            ))}
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[#302a2d] pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div
              aria-live="polite"
              className={`text-sm ${
                message?.type === "error" ? "text-red-300" : "text-[#b9efc5]"
              }`}
            >
              {message?.text}
            </div>
            <button
              type="button"
              onClick={onSave}
              disabled={isSaving || isLoading || !week.weekNumber}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#8c354e] px-5 py-3 text-sm font-bold text-[#fff5f6] transition-colors hover:bg-[#a44760] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-[18px]">
                {isSaving ? "sync" : "save"}
              </span>
              {isSaving ? "جارٍ حفظ التغييرات..." : "حفظ تغييرات الأسبوع"}
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
