import type { GrowthStage } from "../../lib/api/types";
import { getGrowthStageLabel } from "../../lib/data/growth-stage";

type GrowthStageListSidebarProps = {
  stages: GrowthStage[];
  filteredStages: GrowthStage[];
  selectedStageId: number;
  search: string;
  isLoading: boolean;
  onSearchChange: (value: string) => void;
  onSelectStage: (stageId: number) => void;
};

export default function GrowthStageListSidebar({
  stages,
  filteredStages,
  selectedStageId,
  search,
  isLoading,
  onSearchChange,
  onSelectStage,
}: GrowthStageListSidebarProps) {
  return (
    <aside className="min-w-0 rounded-2xl border border-[#302a2d] bg-[#1a191d] p-3 sm:p-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold text-[#8e878c]">المحتوى المتاح</p>
          <h2 className="mt-1 text-lg font-bold">مراحل النمو</h2>
        </div>
        <span className="rounded-lg border border-[#633642] bg-[#3a2027] px-2 py-1 text-xs font-bold text-[#ffb2be]">
          {stages.length || "-"}
        </span>
      </div>

      <label className="relative mb-4 block">
        <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[18px] text-[#8e878c]">
          search
        </span>
        <input
          aria-label="البحث في مراحل النمو"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="ابحثي بالمرحلة أو العنوان"
          className="min-h-11 w-full rounded-xl border border-[#302a2d] bg-[#18171c] py-2.5 pr-10 pl-3 text-sm text-[#f5eef0] outline-none transition placeholder:text-[#70696e] focus:border-[#ffb2be]/60"
        />
      </label>

      <div className="hide-scrollbar flex max-h-[190px] min-w-0 flex-row gap-2 overflow-x-auto overflow-y-hidden pb-1 lg:max-h-[540px] lg:flex-col lg:overflow-y-auto lg:overflow-x-hidden">
        {isLoading ? (
          <div
            aria-label="جارٍ تحميل مراحل النمو"
            aria-busy="true"
            className="grid w-full gap-2 px-1 py-2"
            role="status"
          >
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                aria-hidden="true"
                className="skeleton h-11 w-full rounded-xl"
              />
            ))}
          </div>
        ) : filteredStages.length === 0 ? (
          <p className="px-2 py-5 text-sm text-[#8e878c]">لا توجد نتائج</p>
        ) : (
          filteredStages.map((stage) => {
            const isActive = stage.id === selectedStageId;

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onSelectStage(stage.id)}
                className={`flex min-h-11 shrink-0 items-center justify-between gap-3 rounded-xl border px-3 py-3 text-right text-sm transition-colors lg:w-full ${
                  isActive
                    ? "border-[#ffb2be]/60 bg-[#3a2027] text-[#ffb2be]"
                    : "border-[#302a2d] bg-[#18171c] text-[#bdb5ba] hover:border-[#633642] hover:text-[#f5eef0]"
                }`}
              >
                <span>{getGrowthStageLabel(stage)}</span>
                <span
                  className={`material-symbols-outlined text-[17px] ${
                    isActive ? "text-[#ffb2be]" : "text-[#70696e]"
                  }`}
                >
                  {isActive ? "edit" : "chevron_left"}
                </span>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}
