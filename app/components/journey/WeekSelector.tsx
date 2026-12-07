"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getWeeks } from "../../lib/api/weeks";
import type { PregnancyWeek } from "../../lib/api/types";
import TrimesterLinks from "./TrimesterLinks";
import WeekMonthList from "./WeekMonthList";
import { getUniqueWeeks } from "./week-selector-data";

export default function WeekSelector() {
  const pathname = usePathname();
  const activeWeekRef = useRef<HTMLAnchorElement | null>(null);
  const [weeksData, setWeeksData] = useState<PregnancyWeek[]>([]);
  const [loadError, setLoadError] = useState("");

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
      // Remember the selected week so other parts of the journey can restore it.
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
      className="rounded-xl border border-outline-variant bg-surface-container-lowest p-4"
    >
      <TrimesterLinks />

      <div className="mb-4 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">
          calendar_month
        </span>
        <h2 className="font-semibold text-on-surface">اختر أسبوع الحمل</h2>
      </div>

      <WeekMonthList
        weeks={weeksData}
        pathname={pathname}
        activeWeekRef={activeWeekRef}
      />

      {loadError && (
        <p className="mt-3 text-sm text-red-400" role="status">
          {loadError}
        </p>
      )}
    </section>
  );
}
