"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import GrowthStageSelector from "./GrowthStageSelector";
import { ApiError } from "../../lib/api/client";
import {
  getGrowthStages,
  getGrowthStagesByTimeGroup,
} from "../../lib/api/growth";
import type { GrowthStage } from "../../lib/api/types";
import { getGrowthStageLabel } from "../../lib/data/growth-stage";
import ScrollReavel from "../ui/ScrollReavel";

type GrowthJourneyProps = {
  stageId?: number;
};

function getContentAreas(stage: GrowthStage) {
  return [
    { title: "التطور الجسدي", icon: "accessibility_new", content: stage.physicalUpgrade },
    { title: "التطور الحسي", icon: "visibility", content: stage.sensoryUpgrade },
    { title: "التطور الاجتماعي", icon: "groups", content: stage.socialUpgrade },
    { title: "النمو والتعلم", icon: "trending_up", content: stage.growth },
    { title: "الرضاعة والتغذية", icon: "child_friendly", content: stage.breastfeeding },
    { title: "النوم", icon: "bedtime", content: stage.sleeping },
    { title: "الصحة", icon: "health_and_safety", content: stage.health },
    { title: "الرعاية والسلامة", icon: "favorite", content: stage.care },
    { title: "نشاط مقترح", icon: "sports_esports", content: stage.recommendedActivity },
    { title: "أسئلة شائعة", icon: "quiz", content: stage.faqs },
  ].filter((area) => Boolean(area.content));
}

export default function GrowthJourney({ stageId }: GrowthJourneyProps) {
  const [stages, setStages] = useState<GrowthStage[]>([]);
  const [childStages, setChildStages] = useState<GrowthStage[]>([]);
  const [childrenForStageId, setChildrenForStageId] = useState<number | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [childrenError, setChildrenError] = useState("");
  const [childrenErrorForStageId, setChildrenErrorForStageId] = useState<
    number | null
  >(null);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [childrenAttempt, setChildrenAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    getGrowthStages()
      .then((result) => {
        if (!cancelled) setStages(result);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setLoadError(
            error instanceof ApiError && error.status === 401
              ? "خدمة بيانات نمو الطفل العامة ترفض الطلب حاليًا."
              : error instanceof Error
                ? error.message
                : "تعذر تحميل مراحل نمو الطفل.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [loadAttempt]);

  const currentIndex =
    stageId === undefined
      ? -1
      : stages.findIndex((stage) => stage.id === stageId);
  const stage = currentIndex >= 0 ? stages[currentIndex] : null;

  useEffect(() => {
    let cancelled = false;

    if (isLoading || !stage) {
      return () => {
        cancelled = true;
      };
    }

    getGrowthStagesByTimeGroup(stage.timeGroup)
      .then((result) => {
        if (!cancelled) {
          setChildStages(result.filter((childStage) => childStage.id !== stage.id));
          setChildrenForStageId(stage.id);
          setChildrenError("");
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setChildrenError(
            error instanceof Error
              ? error.message
              : "تعذر تحميل المراحل المرتبطة.",
          );
          setChildrenErrorForStageId(stage.id);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [childrenAttempt, isLoading, stage]);

  const previousStage = currentIndex > 0 ? stages[currentIndex - 1] : null;
  const nextStage =
    currentIndex >= 0 && currentIndex < stages.length - 1
      ? stages[currentIndex + 1]
      : null;
  const stageLabel = stage ? getGrowthStageLabel(stage) : "";

  const contentAreas = stage ? getContentAreas(stage) : [];

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-background pb-32 text-on-background lg:pb-16"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:gap-8 lg:px-8 lg:py-12">
        <header className="max-w-3xl">
          <p className="mb-2 text-sm font-medium text-primary">رحلة طفلك</p>
          <h1 className="text-3xl font-bold text-on-surface md:text-4xl">
            {stage ? stageLabel : "مراحل نمو الطفل"}
          </h1>
          <p className="mt-3 text-base leading-7 text-on-surface-variant">
            تابعي تطور طفلك مرحلةً بمرحلة، من الأسابيع الأولى وحتى سنوات الطفولة.
          </p>
        </header>

        {isLoading ? (
          <div
            aria-label="جارٍ تحميل مراحل نمو الطفل"
            aria-busy="true"
            className="grid gap-5 lg:grid-cols-2 lg:gap-6"
            role="status"
          >
            {[1, 2, 3, 4].map((item) => (
              <section
                key={item}
                aria-hidden="true"
                className="grid gap-4 rounded-2xl border border-outline-variant bg-surface-container p-6 md:p-8"
              >
                <div className="flex items-center gap-3">
                  <div className="skeleton skeleton-circle h-12 w-12 shrink-0" />
                  <div className="skeleton h-6 w-1/3" />
                </div>
                <div className="skeleton h-4 w-full" />
                <div className="skeleton h-4 w-full" />
                <div className="skeleton h-4 w-3/4" />
              </section>
            ))}
          </div>
        ) : loadError ? (
          <div className="grid gap-3" role="alert">
            <p className="text-sm text-error">{loadError}</p>
            <button
              className="min-h-11 w-fit rounded-xl border border-outline-variant px-4 text-sm font-semibold text-on-surface"
              onClick={() => {
                setIsLoading(true);
                setLoadError("");
                setChildrenError("");
                setLoadAttempt((attempt) => attempt + 1);
              }}
              type="button"
            >
              إعادة المحاولة
            </button>
          </div>
        ) : stages.length === 0 ? (
          <p className="text-sm text-on-surface-variant" role="status">
            لا توجد مراحل نمو متاحة حاليًا.
          </p>
        ) : (
          <>
            <GrowthStageSelector stages={stages} currentStageId={stageId} />

            {stage && childrenErrorForStageId === stage.id && childrenError && (
              <div className="grid gap-3" role="alert">
                <p className="text-sm text-error">{childrenError}</p>
                <button
                  className="min-h-11 w-fit rounded-xl border border-outline-variant px-4 text-sm font-semibold text-on-surface"
                  onClick={() => {
                    setChildrenError("");
                    setChildrenAttempt((attempt) => attempt + 1);
                  }}
                  type="button"
                >
                  إعادة المحاولة
                </button>
              </div>
            )}

            {stageId === undefined ? (
              <p className="text-on-surface-variant">
                اختاري عمر الطفل لعرض تفاصيل المرحلة ومعلومات الرعاية.
              </p>
            ) : !stage ? (
              <div className="grid gap-3 text-on-surface-variant">
                <p>لم يتم العثور على مرحلة النمو المطلوبة.</p>
                <Link
                  className="w-fit font-semibold text-primary underline underline-offset-4"
                  href="/child-journey"
                >
                  عرض كل المراحل
                </Link>
              </div>
            ) : (
              <>
                {childrenForStageId === stage.id && childStages.length > 0 && (
                  <section
                    aria-labelledby="growth-children-title"
                    className="rounded-2xl border border-outline-variant bg-surface-container-lowest p-5"
                  >
                    <h2
                      id="growth-children-title"
                      className="mb-4 text-lg font-bold text-on-surface"
                    >
                      مراحل هذا العمر
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {childStages.map((childStage) => (
                        <Link
                          className="rounded-full bg-surface-container px-4 py-2 text-sm font-medium text-on-surface transition hover:bg-primary hover:text-on-primary"
                          href={`/child-journey/${childStage.id}`}
                          key={childStage.id}
                        >
                          {getGrowthStageLabel(childStage)}
                        </Link>
                      ))}
                    </div>
                  </section>
                )}

                <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
                  <ScrollReavel>
                    <section className="h-full rounded-2xl border border-outline-variant bg-surface-container p-6 md:p-8">
                      <div className="mb-6 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm text-primary">{stageLabel}</p>
                          <h2 className="mt-1 text-2xl font-bold text-on-surface">
                            {stage.levelTitle}
                          </h2>
                        </div>
                        <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
                          <span className="material-symbols-outlined text-3xl">
                            child_care
                          </span>
                        </div>
                      </div>
                      {stage.intro ? (
                        <p className="whitespace-pre-line leading-7 text-on-surface-variant">
                          {stage.intro}
                        </p>
                      ) : (
                        <p className="text-on-surface-variant">
                          لا توجد مقدمة مسجلة لهذه المرحلة.
                        </p>
                      )}
                    </section>
                  </ScrollReavel>

                  {contentAreas.map((area) => (
                    <ScrollReavel key={area.title}>
                      <section className="h-full rounded-2xl border border-outline-variant bg-surface-container p-6 md:p-8">
                        <div className="flex items-center gap-3">
                          <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary-container">
                            <span className="material-symbols-outlined text-secondary">
                              {area.icon}
                            </span>
                          </div>
                          <h2 className="text-xl font-bold text-on-surface">
                            {area.title}
                          </h2>
                        </div>
                        <p className="mt-4 whitespace-pre-line leading-7 text-on-surface-variant">
                          {area.content}
                        </p>
                      </section>
                    </ScrollReavel>
                  ))}

                  {stage.finalMessage && (
                    <ScrollReavel>
                      <section className="rounded-2xl border border-outline-variant bg-primary-container/20 p-6 md:p-8 lg:col-span-2">
                        <p className="whitespace-pre-line leading-7 text-on-surface">
                          {stage.finalMessage}
                        </p>
                      </section>
                    </ScrollReavel>
                  )}
                </div>

                <section className="mt-2 rounded-2xl border border-outline-variant bg-surface-container-lowest p-5">
                  <h2 className="mb-4 text-center text-lg font-bold text-on-surface">
                    التنقل بين مراحل النمو
                  </h2>
                  <div className="grid grid-cols-2 gap-3">
                    {previousStage ? (
                      <Link
                        className="flex min-h-12 items-center justify-center rounded-xl border border-outline-variant bg-surface-container px-4 py-3 text-center text-sm font-semibold text-on-surface"
                        href={`/child-journey/${previousStage.id}`}
                      >
                        السابق: {getGrowthStageLabel(previousStage)}
                      </Link>
                    ) : (
                      <Link
                        className="flex min-h-12 items-center justify-center rounded-xl border border-outline-variant bg-surface-container px-4 py-3 text-sm font-semibold text-on-surface"
                        href="/child-journey"
                      >
                        كل المراحل
                      </Link>
                    )}
                    {nextStage ? (
                      <Link
                        className="flex min-h-12 items-center justify-center rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-on-primary"
                        href={`/child-journey/${nextStage.id}`}
                      >
                        التالي: {getGrowthStageLabel(nextStage)}
                      </Link>
                    ) : (
                      <Link
                        className="flex min-h-12 items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-on-primary"
                        href="/child-journey"
                      >
                        كل المراحل
                      </Link>
                    )}
                  </div>
                </section>
              </>
            )}
          </>
        )}
      </div>
    </main>
  );
}
