import Link from "next/link";
import { TRIMESTER_LINKS } from "./week-selector-data";

type TrimesterLinksProps = {
  currentWeek?: number;
};

export default function TrimesterLinks({
  currentWeek,
}: TrimesterLinksProps) {
  const activeTrimester =
    TRIMESTER_LINKS.find(
      (trimester) =>
        currentWeek !== undefined &&
        currentWeek >= trimester.from &&
        currentWeek <= trimester.to,
    ) ?? TRIMESTER_LINKS[0];

  return (
    <nav
      aria-label="التنقل بين أثلاث الحمل"
      className="mb-4 overflow-x-auto hide-scrollbar"
    >
      <div className="flex w-max gap-1.5 rounded-2xl bg-surface-container p-1.5">
        {TRIMESTER_LINKS.map((trimester) => (
          <Link
            key={trimester.week}
            href={`/journey/week_${trimester.week}`}
            aria-current={
              trimester.week === activeTrimester.week ? "page" : undefined
            }
            className={
              trimester.week === activeTrimester.week
                ? "shrink-0 whitespace-nowrap rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-on-primary shadow-sm"
                : "shrink-0 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium text-on-surface-variant transition-colors hover:bg-surface-container-high"
            }
          >
            {trimester.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
