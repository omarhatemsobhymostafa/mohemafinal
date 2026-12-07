import type { PregnancyStats } from "./pregnancy-stats";

type DashboardWelcomeProps = {
  userName: string;
  pregnancyStats: PregnancyStats | null;
};

export default function DashboardWelcome({
  userName,
  pregnancyStats,
}: DashboardWelcomeProps) {
  return (
    <section className="relative z-10 flex w-full flex-col gap-3 rounded-2xl border border-[#302a2d] bg-[#211f26] p-4 sm:p-5 xl:col-span-12 xl:flex-row xl:items-center xl:justify-between xl:px-7 xl:py-6">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#3a2027] border border-[#633642] text-[#ffb2be] text-[11px] font-medium">
            <span className="material-symbols-outlined text-[14px]">
              favorite
            </span>
            <span>مساحتكِ الدافئة والآمنة</span>
          </div>

          <h1 className="text-[21px] font-extrabold text-[#f5eef0] tracking-tight leading-snug">
            أهلاً بيكي، {userName.split(" ")[0]}
          </h1>

          <p className="text-[12.5px] text-[#bdb5ba] leading-relaxed">
            نتمنى لكِ ولطفلكِ يوماً مريحاً مفعماً بالسكينة والرضا 🌸
          </p>
        </div>

        <div className="hidden min-w-[280px] items-center gap-3 rounded-xl border border-[#633642]/50 bg-[#18171c] px-4 py-3 xl:flex">
          <span className="material-symbols-outlined flex h-11 w-11 shrink-0 items-center content-center justify-center rounded-full bg-[#40242e] text-center text-[22px] text-[#ffb2be]">
            calendar_month
          </span>
          <div className="min-w-0">
            <span className="block text-[11px] text-[#8e878c]">
              {pregnancyStats ? "رحلتكِ الآن" : "ابدئي رحلتكِ"}
            </span>
            <span className="mt-1 block text-sm font-bold text-[#f5eef0]">
              {pregnancyStats
                ? `الأسبوع ${pregnancyStats.week} من الحمل`
                : "حددي تاريخ آخر دورة"}
            </span>
            {pregnancyStats && (
              <span className="mt-0.5 block text-xs text-[#ffb2be]">
                موعد الولادة المتوقع: {pregnancyStats.dueDate}
              </span>
            )}
          </div>
        </div>
    </section>
  );
}
