import Link from "next/link";
import { TRIMESTER_LINKS } from "./week-selector-data";

export default function TrimesterLinks() {
  return (
    <div className="mb-5 overflow-x-auto hide-scrollbar">
      <div className="flex w-max gap-3 rounded-full border-2 border-dashed border-stone-700 p-2">
        {TRIMESTER_LINKS.map((trimester) => (
          <Link
            key={trimester.week}
            href={`/journey/week_${trimester.week}`}
            className="shrink-0 whitespace-nowrap rounded-full bg-surface-container px-5 py-2 text-sm font-medium text-on-surface transition hover:scale-105"
          >
            {trimester.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
