"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { createChild, getMyChildren } from "../../lib/api/children";
import { getGrowthStages } from "../../lib/api/growth";
import type { GrowthStage, TrackedChild } from "../../lib/api/types";
import {
  getGrowthStageForAge,
  getGrowthStageLabel,
} from "../../lib/data/growth-stage";

function getTodayDate() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

function formatBirthDate(value: string) {
  return new Intl.DateTimeFormat("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

export default function ChildrenDashboard() {
  const [children, setChildren] = useState<TrackedChild[]>([]);
  const [stages, setStages] = useState<GrowthStage[]>([]);
  const [name, setName] = useState("");
  const [birthDay, setBirthDay] = useState("");
  const [isLoadingChildren, setIsLoadingChildren] = useState(true);
  const [isLoadingStages, setIsLoadingStages] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [childrenError, setChildrenError] = useState("");
  const [stagesError, setStagesError] = useState("");
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;

    getMyChildren()
      .then((result) => {
        if (!cancelled) setChildren(result);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setChildrenError(
            error instanceof Error ? error.message : "تعذر تحميل بيانات الأطفال.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoadingChildren(false);
      });

    getGrowthStages()
      .then((result) => {
        if (!cancelled) setStages(result);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setStagesError(
            error instanceof Error
              ? error.message
              : "تعذر تحميل مراحل نمو الطفل.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoadingStages(false);
      });

    return () => {
      cancelled = true;
    };
  }, [loadAttempt]);

  async function handleAddChild(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setSuccessMessage("");
    setIsSubmitting(true);

    try {
      const child = await createChild(name.trim(), birthDay);
      setChildren((current) => [
        child,
        ...current.filter((item) => item._id !== child._id),
      ]);
      setName("");
      setBirthDay("");
      setSuccessMessage("تمت إضافة الطفل بنجاح.");
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "تعذر إضافة الطفل.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function retryLoading() {
    setIsLoadingChildren(true);
    setIsLoadingStages(true);
    setChildrenError("");
    setStagesError("");
    setLoadAttempt((attempt) => attempt + 1);
  }

  return (
    <section
      aria-labelledby="children-dashboard-title"
      className="grid gap-5 px-4 pb-8 sm:gap-6 lg:px-8"
    >
      <header className="grid gap-1">
        <span className="text-xs font-bold text-[#d6c59d]">متابعة العائلة</span>
        <h2
          id="children-dashboard-title"
          className="text-xl font-bold text-[#f5eef0]"
        >
          أطفالي
        </h2>
        <p className="text-sm text-[#bdb5ba]">
          أضيفي طفلك لمتابعة مرحلته الحالية وأهم معلومات النمو.
        </p>
      </header>

      <form
        className="grid gap-4 rounded-2xl border border-[#302a2d] bg-[#232128] p-4 sm:grid-cols-2 sm:p-5"
        onSubmit={handleAddChild}
      >
        <label className="grid gap-2 text-sm font-medium text-[#f5eef0]">
          اسم الطفل
          <input
            autoComplete="off"
            className="min-h-11 rounded-lg border border-[#494148] bg-[#18171c] px-3 text-[#f5eef0] outline-none focus:border-[#ffb2be]"
            maxLength={100}
            onChange={(event) => setName(event.target.value)}
            required
            type="text"
            value={name}
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-[#f5eef0]">
          تاريخ الميلاد
          <input
            className="min-h-11 rounded-lg border border-[#494148] bg-[#18171c] px-3 text-[#f5eef0] outline-none focus:border-[#ffb2be]"
            max={getTodayDate()}
            onChange={(event) => setBirthDay(event.target.value)}
            required
            type="date"
            value={birthDay}
          />
        </label>
        {formError && (
          <p className="text-sm text-[#ffb2be] sm:col-span-2" role="alert">
            {formError}
          </p>
        )}
        {successMessage && (
          <p className="text-sm text-emerald-300 sm:col-span-2" role="status">
            {successMessage}
          </p>
        )}
        <button
          className="min-h-11 rounded-lg bg-[#6e2b3e] px-5 font-bold text-[#fff5f6] transition hover:bg-[#80344a] disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2 sm:justify-self-start"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "جارٍ الإضافة..." : "إضافة طفل"}
        </button>
      </form>

      {(childrenError || stagesError) && (
        <div className="grid gap-3" role="alert">
          {childrenError && <p className="text-sm text-[#ffb2be]">{childrenError}</p>}
          {stagesError && <p className="text-sm text-[#ffb2be]">{stagesError}</p>}
          <button
            className="min-h-10 w-fit rounded-lg border border-[#ffb2be]/30 px-4 text-sm font-semibold text-[#ffb2be]"
            disabled={isLoadingChildren || isLoadingStages}
            onClick={retryLoading}
            type="button"
          >
            إعادة المحاولة
          </button>
        </div>
      )}

      {isLoadingChildren || isLoadingStages ? (
        <p className="text-sm text-[#bdb5ba]" role="status">
          جارٍ تحميل بيانات الأطفال ومراحل النمو...
        </p>
      ) : children.length === 0 ? (
        <p className="text-sm text-[#bdb5ba]">
          لم تتم إضافة أطفال بعد. أضيفي بيانات طفلك لعرض مرحلته.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {children.map((child) => {
            const stage = getGrowthStageForAge(child.birthDate, stages);

            return (
              <article
                className="grid content-start gap-4 rounded-2xl border border-[#302a2d] bg-[#232128] p-5"
                key={child._id}
              >
                <header className="flex items-start gap-3">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-[#ffb2be]/30 bg-[#211f24] text-[#ffb2be]">
                    <span className="material-symbols-outlined">child_care</span>
                  </div>
                  <div className="grid gap-1">
                    <h3 className="font-bold text-[#f5eef0]">{child.name}</h3>
                    <p className="text-sm text-[#bdb5ba]">
                      تاريخ الميلاد: {formatBirthDate(child.birthDate)}
                    </p>
                  </div>
                </header>

                <div className="grid gap-2 border-t border-[#302a2d] pt-4">
                  {stage ? (
                    <>
                      <h4 className="font-semibold text-[#ffb2be]">
                        {getGrowthStageLabel(stage)}
                      </h4>
                      {stage.intro ? (
                        <p className="whitespace-pre-line text-sm leading-6 text-[#d2c2ca]">
                          {stage.intro}
                        </p>
                      ) : (
                        <p className="text-sm text-[#bdb5ba]">
                          لا توجد مقدمة مسجلة لهذه المرحلة.
                        </p>
                      )}
                      <Link
                        className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#6e2b3e] px-4 py-2 text-sm font-bold text-[#fff5f6] transition hover:bg-[#80344a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffb2be]"
                        href={`/child-journey/${stage.id}`}
                      >
                        معلومات أكثر عن المرحلة
                        <span
                          aria-hidden="true"
                          className="material-symbols-outlined text-lg"
                        >
                          arrow_back
                        </span>
                      </Link>
                    </>
                  ) : (
                    <p className="text-sm text-[#bdb5ba]">
                      لا توجد مرحلة نمو مطابقة لعمر الطفل في بيانات الخادم.
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
