"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { GrowthStage } from "../../lib/api/types";
import { getGrowthStageLabel } from "../../lib/data/growth-stage";

type GrowthStageSelectorProps = {
  stages: GrowthStage[];
  currentStageId?: number;
};

type GrowthStageGroup = {
  key: string;
  label: string;
  stages: GrowthStage[];
};

const growthGroupLabels: Record<string, string> = {
  "of-month-1": "أسابيع الشهر الأول",
  "of-year-1": "أشهر السنة الأولى",
  "of-year-2": "أشهر السنة الثانية",
  "year-review": "الأعوام التالية",
};

function getGrowthStageGroups(stages: GrowthStage[]): GrowthStageGroup[] {
  const groups = new Map<string, GrowthStageGroup>();

  for (const stage of stages) {
    let group = groups.get(stage.timeGroup);
    if (!group) {
      group = {
        key: stage.timeGroup,
        label: growthGroupLabels[stage.timeGroup] ?? stage.timeGroup,
        stages: [],
      };
      groups.set(stage.timeGroup, group);
    }

    group.stages.push(stage);
  }

  return [...groups.values()];
}

export default function GrowthStageSelector({
  stages,
  currentStageId,
}: GrowthStageSelectorProps) {
  const stagesRef = useRef<HTMLDivElement | null>(null);
  const activeStageRef = useRef<HTMLAnchorElement | null>(null);
  const groupedStages = getGrowthStageGroups(stages);

  useEffect(() => {
    activeStageRef.current?.scrollIntoView({
      behavior: "instant",
      block: "nearest",
      inline: "center",
    });
  }, [currentStageId, stages]);

  function scrollStages(direction: -1 | 1) {
    const list = stagesRef.current;
    if (!list) return;

    list.scrollBy({
      left: direction * Math.max(list.clientWidth * 0.65, 320),
      behavior: "smooth",
    });
  }

  return (
    <section
      aria-label="اختيار مرحلة نمو الطفل"
      className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 overflow-hidden"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">
            child_care
          </span>
          <h2 className="font-semibold text-on-surface">اختاري عمر الطفل</h2>
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          <button
            aria-controls="growth-stage-scroller"
            aria-label="التمرير إلى المراحل السابقة"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface-container text-on-surface transition-colors hover:border-primary/60 hover:text-primary"
            onClick={() => scrollStages(1)}
            type="button"
          >
            <span aria-hidden="true" className="material-symbols-outlined">
              chevron_right
            </span>
          </button>
          <button
            aria-controls="growth-stage-scroller"
            aria-label="التمرير إلى المراحل التالية"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface-container text-on-surface transition-colors hover:border-primary/60 hover:text-primary"
            onClick={() => scrollStages(-1)}
            type="button"
          >
            <span aria-hidden="true" className="material-symbols-outlined">
              chevron_left
            </span>
          </button>
        </div>
      </div>

      <div
        className="hide-scrollbar flex gap-4 overflow-x-auto pb-2 scroll-smooth"
        id="growth-stage-scroller"
        ref={stagesRef}
      >
        {groupedStages.map((group) => (
          <div key={group.key} className="flex shrink-0 flex-col gap-2">
            <h3 className="px-2 text-sm font-bold text-on-surface-variant">
              {group.label}
            </h3>
            <div className="flex w-max gap-2 rounded-2xl border-2 border-dashed border-outline-variant p-2">
              {group.stages.map((stage) => {
                const isActive = currentStageId === stage.id;

                return (
                  <Link
                    aria-current={isActive ? "page" : undefined}
                    className={
                      isActive
                        ? "shrink-0 whitespace-nowrap rounded-full bg-primary px-5 py-2 text-sm font-medium text-on-primary shadow-sm"
                        : "shrink-0 whitespace-nowrap rounded-full bg-surface-container px-5 py-2 text-sm font-medium text-on-surface transition hover:scale-105"
                    }
                    href={`/child-journey/${stage.id}`}
                    key={stage.id}
                    ref={isActive ? activeStageRef : null}
                  >
                    {getGrowthStageLabel(stage)}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
