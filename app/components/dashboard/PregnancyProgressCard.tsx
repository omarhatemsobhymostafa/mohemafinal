import Link from "next/link";
import Ai from "./Ai";
import type { PregnancyStats } from "./pregnancy-stats";

type PregnancyProgressCardProps = {
  pregnancyStats: PregnancyStats | null;
};

export default function PregnancyProgressCard({
  pregnancyStats,
}: PregnancyProgressCardProps) {
  return (
    <section className="relative flex w-full min-w-0 flex-col gap-4 overflow-hidden rounded-2xl border border-[#302a2d] bg-[#232128] p-4 sm:p-5 xl:col-span-7 xl:p-6">
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ffb2be]/30 bg-[#40242e] text-[#ffb2be]">
            <span className="material-symbols-outlined text-[22px]">
              pregnant_woman
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#8e878c] block">
              المسار الأول
            </span>
            <h2 className="text-[17px] font-bold text-[#f5eef0] flex items-center gap-1.5">
              حملي
            </h2>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2.5 items-center bg-[#18171c] rounded-xl p-3 border border-[#302a2d]">
        <div className="col-span-2 space-y-0.5">
          <span className="text-[11px] text-[#8e878c] block">المرحلة الحالية</span>
          <p className="text-[17px] font-extrabold text-[#f5eef0] leading-tight">
            {pregnancyStats
              ? `الأسبوع ${pregnancyStats.week}`
              : "لم يبدأ الحساب"}
          </p>
          <span className="text-[12px] text-[#ffb2be] font-medium block">
            {pregnancyStats ? "حمل نشط" : "اختاري تاريخ آخر دورة"}
          </span>
        </div>

        <div className="col-span-1 flex flex-col items-center justify-center rounded-lg border border-[#302a2d] bg-[#211f24] p-2 text-center">
          <span className="text-2xl font-medium text-[#ffb2be]">
            {pregnancyStats?.remainingWeeks ?? 40}
          </span>
          <span className="text-[10px] text-[#8e878c] block mt-0.5">
            اسبوع متبقي
          </span>
          <span className="text-[11px] font-bold text-[#ffb2be] block leading-tight"></span>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex justify-between items-center text-[12px]">
          <span className="font-medium text-[#f5eef0]">
            اكتمال الرحلة: {pregnancyStats?.progress ?? 0}٪
          </span>
          <span className="text-[#ffb2be] font-bold text-[11px] flex items-center gap-1">
            <span>متبقي {pregnancyStats?.remainingWeeks ?? 40} أسبوعًا</span>
            <span>✨</span>
          </span>
        </div>

        <div className="relative w-full h-2.5 bg-[#17161b] rounded-full overflow-hidden border border-[#302a2d] p-px">
          <div
            className="h-full rounded-full bg-[#ffb2be]"
            style={{ width: `${pregnancyStats?.progress ?? 0}%` }}
          />
        </div>

        <div className="flex justify-between text-[10px] text-[#8e878c] px-0.5">
          <span>الأسبوع ١</span>
          <span>الأسبوع ٢٠</span>
          <span>الأسبوع ٤٠</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[12px] bg-[#18171c] border border-[#302a2d] px-3 py-2 rounded-xl">
        <span className="text-[#bdb5ba] flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[#d6c59d] text-[18px]">
            event_available
          </span>
          موعد الولادة المتوقع:
        </span>
        <span className="text-[#ffb2be] font-bold">
          {pregnancyStats?.dueDate ?? "سيظهر بعد اختيار التاريخ"}
        </span>
      </div>

      <Ai week={pregnancyStats?.week} />

      <Link
        href={
          pregnancyStats
            ? `/journey/week_${pregnancyStats.week}`
            : "#pregnancy-date-calculator"
        }
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#ffb2be]/30 bg-[#8c354e] py-3 text-[13px] font-bold text-[#fff5f6] transition-colors hover:bg-[#a44760]"
      >
        <span>
          {pregnancyStats ? "متابعة تفاصيل الحمل" : "ابدئي رحلة الحمل"}
        </span>
        <span className="material-symbols-outlined text-[16px]">
          arrow_back
        </span>
      </Link>
    </section>
  );
}
