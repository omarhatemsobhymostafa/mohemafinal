import type { PregnancyStats } from "./pregnancy-stats";

type PregnancyDateCalculatorProps = {
  lastPeriod: string;
  pregnancyStats: PregnancyStats | null;
  isSaving: boolean;
  saveMessage: string;
  onDateChange: (date: string) => void;
  onSave: () => void;
};

export default function PregnancyDateCalculator({
  lastPeriod,
  pregnancyStats,
  isSaving,
  saveMessage,
  onDateChange,
  onSave,
}: PregnancyDateCalculatorProps) {
  return (
    <section
      id="pregnancy-date-calculator"
      className="scroll-mt-24 relative flex w-full flex-col gap-3 overflow-hidden rounded-2xl border border-[#633642]/40 bg-[#232128] p-4 sm:p-5 xl:col-span-5 xl:p-6"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#40242e] text-[#ffb2be] flex items-center justify-center border border-[#ffb2be]/30">
            <span className="material-symbols-outlined text-[18px]">
              calendar_month
            </span>
          </div>
          <div>
            <span className="text-[10px] text-[#8e878c] font-bold block">
              حاسبة الحمل التفاعلية
            </span>
            <h3 className="text-[14px] font-bold text-[#f5eef0] leading-tight">
              تاريخ أول يوم لآخر دورة (LMP)
            </h3>
          </div>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-[#3a2027] border border-[#633642] text-[#ffb2be] text-[11px] font-semibold flex items-center gap-1">
          <span className="material-symbols-outlined text-[13px]">
            verified
          </span>
          معتمد طبياً
        </span>
      </div>

      <div className="p-3 rounded-xl bg-[#18171c] border border-[#302a2d] flex flex-col gap-2.5">
        <div className="flex items-center justify-between text-[11px] text-[#bdb5ba]">
          <span className="flex items-center gap-1">
            <span className="material-symbols-outlined text-[#ffb2be] text-[15px]">
              edit_calendar
            </span>
            منتقي التاريخ المباشر:
          </span>
          <span className="text-[#d6c59d] text-[10.5px]">
            دورة منتظمة (٢٨ يوماً)
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="last-period" className="text-[10px] text-[#8e878c]">
            اختاري تاريخ أول يوم لآخر دورة
          </label>
          <input
            id="last-period"
            type="date"
            value={lastPeriod}
            onChange={(event) => onDateChange(event.target.value)}
            className="min-h-11 w-full rounded-lg border border-[#ffb2be]/30 bg-[#211f24] px-3 py-2 text-[#ffb2be] outline-none focus:border-[#ffb2be]"
          />

          <button
            type="button"
            onClick={onSave}
            disabled={!lastPeriod || isSaving}
            className="min-h-11 w-full rounded-lg bg-[#6e2b3e] px-3 py-2 text-[12px] font-bold text-[#fff5f6] transition-colors hover:bg-[#8c354e] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSaving ? "جارٍ الحفظ..." : "حفظ التاريخ"}
          </button>

          {saveMessage && (
            <span className="text-[11px] text-[#ffb2be]" role="status">
              {saveMessage}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[#302a2d]/60 text-[11px]">
          <span className="text-[#8e878c] flex items-center gap-1">
            <span className="material-symbols-outlined text-[13px] text-[#ffb2be]">
              timelapse
            </span>
            العمر الجنيني المحسوب:
          </span>
          <span className="font-bold text-[#ffb2be] text-[12px] bg-[#3a2027] px-2 py-0.5 rounded-md border border-[#633642]/50">
            {pregnancyStats
              ? `${pregnancyStats.week} أسبوعاً و ${pregnancyStats.day} أيام`
              : "اختاري تاريخ آخر دورة"}
          </span>
        </div>
      </div>
    </section>
  );
}
