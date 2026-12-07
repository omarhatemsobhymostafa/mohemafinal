import type { PregnancyStats } from "./pregnancy-stats";

type DashboardHeaderProps = {
  userName: string;
  pregnancyStats: PregnancyStats | null;
};

export default function DashboardHeader({
  userName,
  pregnancyStats,
}: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 right-0 left-0 z-40 flex h-16 items-center justify-between border-b border-[#302a2d] bg-[#121214] px-4 lg:px-8">
      <div className="flex items-center gap-3">
        <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#40242e] text-sm font-bold text-[#ffb2be] ring-1 ring-[#ffb2be]/30">
          <span className="material-symbols-outlined text-[20px]">person</span>
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#121214]" />
        </div>

        <div className="flex flex-col text-right">
          <span className="font-bold text-[14px] text-[#f5eef0] leading-snug">
            {userName}
          </span>
          <span className="text-[11px] text-[#ffb2be] font-medium leading-none mt-0.5">
            {pregnancyStats
              ? `الأسبوع ${pregnancyStats.week} (حامل)`
              : "لم يتم اختيار التاريخ"}
          </span>
        </div>
      </div>
    </header>
  );
}
