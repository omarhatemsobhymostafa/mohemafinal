"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ApiError } from "../../lib/api/client";
import { createChild, getMyChildren } from "../../lib/api/children";
import { getChildDevelopmentStageForAge } from "../../lib/data/child-development";
import type { TrackedChild } from "../../lib/api/types";

function getErrorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

function formatArabicDate(date: string) {
  return new Intl.DateTimeFormat("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

export default function ChildrenManager() {
  const [children, setChildren] = useState<TrackedChild[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [formError, setFormError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    let cancelled = false;

    getMyChildren()
      .then((result) => {
        if (!cancelled) setChildren(result);
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setLoadError(getErrorMessage(error, "تعذر تحميل بيانات الأطفال."));
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function reloadChildren() {
    setIsLoading(true);
    setLoadError("");

    try {
      setChildren(await getMyChildren());
    } catch (error) {
      setLoadError(getErrorMessage(error, "تعذر تحميل بيانات الأطفال."));
    } finally {
      setIsLoading(false);
    }
  }

  async function handleAddChild(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setSuccessMessage("");
    setIsSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const birthDay = String(formData.get("birthDay") ?? "");

    try {
      const child = await createChild(name, birthDay);
      setChildren((current) => [
        child,
        ...current.filter((existing) => existing._id !== child._id),
      ]);
      form.reset();
      setSuccessMessage("تمت إضافة الطفل بنجاح.");

      try {
        setChildren(await getMyChildren());
      } catch (error) {
        setLoadError(getErrorMessage(error, "تمت الإضافة، لكن تعذر تحديث القائمة."));
      }
    } catch (error) {
      setFormError(
        error instanceof ApiError
          ? error.message
          : getErrorMessage(error, "تعذر إضافة الطفل."),
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      aria-labelledby="children-manager-title"
      className="grid gap-4 px-4 pb-8 sm:gap-5 lg:px-8"
    >
      <header className="grid gap-1">
        <span className="text-[11px] font-bold text-[#d6c59d]">
          متابعة العائلة
        </span>
        <h2
          id="children-manager-title"
          className="text-lg font-bold text-[#f5eef0]"
        >
          أطفالي
        </h2>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#bdb5ba]">
            أضيفي أطفالكِ لمتابعة بياناتهم ومراحل نموهم من مكان واحد.
          </p>
          <Link
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#ffb2be]/30 px-4 text-xs font-semibold text-[#ffb2be] transition-colors hover:bg-[#40242e]"
            href="/child-journey"
          >
            <span className="material-symbols-outlined text-base">explore</span>
            استكشاف مراحل النمو
          </Link>
        </div>
      </header>

      <div className="grid items-start gap-4 xl:grid-cols-3">
        <section
          aria-label="قائمة الأطفال"
          className="grid min-w-0 gap-3 rounded-2xl border border-[#302a2d] bg-[#232128] p-4 sm:p-5 xl:col-span-2"
        >
          {loadError && (
            <div className="grid gap-3">
              <p className="text-sm text-[#ffb2be]" role="alert">{loadError}</p>
              <button
                className="min-h-10 rounded-lg border border-[#ffb2be]/30 px-4 text-sm text-[#ffb2be] hover:bg-[#40242e] disabled:opacity-50"
                disabled={isLoading}
                onClick={reloadChildren}
                type="button"
              >
                إعادة المحاولة
              </button>
            </div>
          )}
          {isLoading ? (
            <p className="text-sm text-[#bdb5ba]" role="status">
              جارٍ تحميل بيانات الأطفال...
            </p>
          ) : children.length === 0 ? (
            <p className="text-sm text-[#bdb5ba]">لم تتم إضافة أطفال بعد.</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {children.map((child) => {
                const stage = getChildDevelopmentStageForAge(child.birthDate);

                return (
                  <article
                    className="grid content-start justify-items-center gap-3 rounded-xl border border-[#302a2d] bg-[#18171c] p-4 text-center"
                    key={child._id}
                  >
                    <div className="grid justify-items-center gap-2 text-center">
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#ffb2be]/30 bg-[#40242e] text-[#ffb2be]"
                      >
                        child_care
                      </span>
                      <div className="grid justify-items-center gap-1">
                        <h3 className="font-bold text-[#f5eef0]">{child.name}</h3>
                        <p className="text-xs text-[#bdb5ba]">
                          تاريخ الميلاد: {formatArabicDate(child.birthDate)}
                        </p>
                      </div>
                    </div>

                    <div className="grid w-full justify-items-center gap-1 border-t border-[#302a2d] pt-3 text-center">
                      <span className="text-[11px] text-[#d6c59d]">
                        المرحلة {stage.id} · {stage.stageName} · {stage.ageLabel}
                      </span>
                      <h4 className="text-sm font-bold text-[#ffb2be]">
                        {stage.stageName}
                      </h4>
                      {(child.growthData?.intro || child.growthData?.growth || stage.intro) && (
                        <p className="text-xs leading-6 text-[#bdb5ba]">
                          {child.growthData?.intro || child.growthData?.growth || stage.intro}
                        </p>
                      )}
                    </div>

                    {stage && (
                      <Link
                        className="inline-flex min-h-10 w-full max-w-64 items-center justify-center gap-2 rounded-lg border border-[#ffb2be]/30 px-4 text-center text-xs font-semibold text-[#ffb2be] transition-colors hover:bg-[#40242e]"
                        href={`/child-journey/${stage.id}`}
                      >
                        <span className="material-symbols-outlined text-base">explore</span>
                        بيانات المرحلة {stage.id}
                      </Link>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section
          aria-labelledby="add-child-title"
          className="grid content-start gap-4 rounded-2xl border border-[#633642]/40 bg-[#232128] p-4 sm:p-5"
        >
          <div className="grid gap-1">
            <span className="text-[10px] font-bold text-[#8e878c]">ملف جديد</span>
            <h3 id="add-child-title" className="font-bold text-[#f5eef0]">
              إضافة طفل
            </h3>
          </div>

          <form className="grid gap-3" onSubmit={handleAddChild}>
            <label className="grid gap-2 text-xs text-[#bdb5ba]">
              اسم الطفل
              <input
                autoComplete="off"
                className="min-h-11 rounded-lg border border-[#ffb2be]/30 bg-[#211f24] px-3 text-[#f5eef0] outline-none focus:border-[#ffb2be]"
                maxLength={100}
                name="name"
                required
              />
            </label>
            <label className="grid gap-2 text-xs text-[#bdb5ba]">
              تاريخ الميلاد
              <input
                className="min-h-11 rounded-lg border border-[#ffb2be]/30 bg-[#211f24] px-3 text-[#ffb2be] outline-none focus:border-[#ffb2be]"
                max={new Date().toISOString().slice(0, 10)}
                name="birthDay"
                required
                type="date"
              />
            </label>
            {formError && <p className="text-xs text-[#ffb2be]" role="alert">{formError}</p>}
            {successMessage && (
              <p className="text-xs text-[#b9efc5]" role="status">{successMessage}</p>
            )}
            <button
              className="min-h-11 rounded-lg bg-[#6e2b3e] px-4 text-sm font-bold text-[#fff5f6] transition-colors hover:bg-[#8c354e] disabled:cursor-not-allowed disabled:opacity-50"
              disabled={isSubmitting}
              type="submit"
            >
              {isSubmitting ? "جارٍ الإضافة..." : "إضافة الطفل"}
            </button>
          </form>
        </section>
      </div>
    </section>
  );
}
