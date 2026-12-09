import Link from "next/link";
import type { RefObject } from "react";
import type { PregnancyWeek } from "../../lib/api/types";
import { getWeekNumber, PREGNANCY_MONTHS } from "./week-selector-data";

type WeekMonthListProps = {
  weeks: PregnancyWeek[];
  pathname: string;
  activeWeekRef: RefObject<HTMLAnchorElement | null>;
  scrollContainerRef: RefObject<HTMLDivElement | null>;
};

export default function WeekMonthList({
  weeks,
  pathname,
  activeWeekRef,
  scrollContainerRef,
}: WeekMonthListProps) {
  return (
    <div
      className="hide-scrollbar flex gap-4 overflow-x-auto pb-2 scroll-smooth"
      id="week-month-scroller"
      ref={scrollContainerRef}
    >
      {PREGNANCY_MONTHS.map((month) => {
        const monthWeeks = weeks.filter((item) => {
          const week = getWeekNumber(item.weekNumber);
          return week >= month.from && week <= month.to;
        });

        if (monthWeeks.length === 0) return null;

        return (
          <div key={month.name} className="flex shrink-0 flex-col gap-2">
            <h3 className="px-2 text-sm font-bold text-stone-400">
              {month.name}
            </h3>

            <div className="flex w-max gap-2 rounded-full border-2 border-dashed border-stone-700 p-2">
              {monthWeeks.map((item) => {
                const week = getWeekNumber(item.weekNumber);
                const href = `/journey/${item.weekNumber}`;
                const isActive = pathname === href;

                return (
                  <Link
                    key={item.weekNumber}
                    ref={isActive ? activeWeekRef : null}
                    href={href}
                    className={
                      isActive
                        ? "shrink-0 whitespace-nowrap rounded-full bg-primary px-5 py-2 text-sm font-medium text-on-primary shadow-sm"
                        : "shrink-0 whitespace-nowrap rounded-full bg-surface-container px-5 py-2 text-sm font-medium text-on-surface transition hover:scale-105"
                    }
                  >
                    الأسبوع {week}
                  </Link>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
