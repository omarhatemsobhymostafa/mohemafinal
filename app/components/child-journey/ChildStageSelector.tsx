import Link from "next/link";
import { childDevelopmentStages } from "../../lib/data/child-development";

type ChildStageSelectorProps = {
  currentStage?: number;
};

export default function ChildStageSelector({
  currentStage,
}: ChildStageSelectorProps) {
  return (
    <section
      aria-label="اختيار مرحلة نمو الطفل"
      className="min-w-0 max-w-full rounded-xl border border-outline-variant bg-surface-container-lowest p-3 sm:p-4"
    >
      <div className="mb-4 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">timeline</span>
        <h2 className="font-semibold text-on-surface">اختاري مرحلة النمو</h2>
      </div>
      <div className="-mx-1 flex min-w-0 max-w-full snap-x snap-mandatory gap-2 overflow-x-auto px-1 pb-2 hide-scrollbar">
        {childDevelopmentStages.map((stage) => (
          <Link
            aria-current={currentStage === stage.id ? "page" : undefined}
            className={`flex min-h-16 min-w-40 shrink-0 snap-start flex-col items-center justify-center gap-1 rounded-lg border px-3 py-3 text-center transition-colors ${
              currentStage === stage.id
                ? "border-primary bg-primary text-on-primary"
                : "border-outline-variant bg-surface-container text-on-surface hover:border-primary/60"
            }`}
            href={`/child-journey/${stage.id}`}
            key={stage.id}
          >
            <span className="text-sm font-semibold">المرحلة {stage.id}</span>
            <span className="text-xs">{stage.stageName} · {stage.ageLabel}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
