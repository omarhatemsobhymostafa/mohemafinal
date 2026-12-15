"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getWeeks } from "../../lib/api/weeks";
import type { PregnancyWeek } from "../../lib/api/types";
import TrimesterLinks from "./TrimesterLinks";
import WeekMonthList from "./WeekMonthList";
import {
  getUniqueWeeks,
  getWeekNumber,
  TRIMESTER_LINKS,
} from "./week-selector-data";

export default function WeekSelector() {
  const pathname = usePathname();
  const activeWeekRef = useRef<HTMLAnchorElement | null>(null);
  const weekListRef = useRef<HTMLDivElement | null>(null);
  const [weeksData, setWeeksData] = useState<PregnancyWeek[]>([]);
  const [loadError, setLoadError] = useState("");
  const routeWeek = pathname.split("/").pop() ?? "";
  const currentWeek = routeWeek.startsWith("week_")
    ? getWeekNumber(routeWeek)
    : undefined;
  const activeTrimester =
    TRIMESTER_LINKS.find(
      (trimester) =>
        currentWeek !== undefined &&
        currentWeek >= trimester.from &&
        currentWeek <= trimester.to,
    ) ?? TRIMESTER_LINKS[0];
  const trimesterWeeks = weeksData.filter((week) => {
    const weekNumber = getWeekNumber(week.weekNumber);
    return (
      weekNumber >= activeTrimester.from && weekNumber <= activeTrimester.to
    );
  });

  function scrollWeekList(direction: -1 | 1) {
    const list = weekListRef.current;
    if (!list) return;

    list.scrollBy({
      left: direction * Math.max(list.clientWidth * 0.65, 320),
      behavior: "smooth",
    });
  }

  useEffect(() => {
    let cancelled = false;

    getWeeks()
      .then((weeks) => {
        if (!cancelled) setWeeksData(getUniqueWeeks(weeks));
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setLoadError(
          error instanceof Error
            ? error.message
            : "تعذر تحميل بيانات الأسابيع",
        );
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const currentWeek = pathname.split("/").pop();

    if (currentWeek?.startsWith("week_")) {
      // Remember the selected week so returning to the journey can preserve
      // the user's place, even when navigation starts outside the selector.
      localStorage.setItem("selectedWeek", currentWeek);
    }
  }, [pathname]);

  useEffect(() => {
    activeWeekRef.current?.scrollIntoView({
      behavior: "instant",
      block: "nearest",
      inline: "center",
    });
  }, [pathname, weeksData]);

  return (
    <section
      aria-label="اختيار الأسبوع"
      className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4 overflow-hidden "
    >
      <TrimesterLinks currentWeek={currentWeek} />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">
            calendar_month
          </span>
          <h2 className="font-semibold text-on-surface">اختر أسبوع الحمل</h2>
        </div>
        <div className="hidden items-center gap-2 lg:flex">
          <button
            aria-controls="week-month-scroller"
            aria-label="التمرير إلى الأسابيع السابقة"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface-container text-on-surface transition-colors hover:border-primary/60 hover:text-primary"
            onClick={() => scrollWeekList(1)}
            type="button"
          >
            <span aria-hidden="true" className="material-symbols-outlined">
              chevron_right
            </span>
          </button>
          <button
            aria-controls="week-month-scroller"
            aria-label="التمرير إلى الأسابيع التالية"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-outline-variant bg-surface-container text-on-surface transition-colors hover:border-primary/60 hover:text-primary"
            onClick={() => scrollWeekList(-1)}
            type="button"
          >
            <span aria-hidden="true" className="material-symbols-outlined">
              chevron_left
            </span>
          </button>
        </div>
      </div>

      <WeekMonthList
        weeks={trimesterWeeks}
        pathname={pathname}
        activeWeekRef={activeWeekRef}
        scrollContainerRef={weekListRef}
      />

      {weeksData.length > 0 && trimesterWeeks.length === 0 && (
        <p className="mt-2 text-sm text-on-surface-variant" role="status">
          لا توجد أسابيع متاحة لهذا الثلث حاليًا.
        </p>
      )}

      {loadError && (
        <p className="mt-3 text-sm text-red-400" role="status">
          {loadError}
        </p>
      )}
    </section>
  );
}
