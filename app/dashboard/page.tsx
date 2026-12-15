"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "../components/auth/AuthProvider";
import ChildrenDashboard from "../components/dashboard/ChildrenDashboard";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import PregnancyDateCalculator from "../components/dashboard/PregnancyDateCalculator";
import PregnancyProgressCard from "../components/dashboard/PregnancyProgressCard";
import { getPregnancyStats } from "../components/dashboard/pregnancy-stats";
import PageSkeleton from "../components/ui/PageSkeleton";
import { ApiError } from "../lib/api/client";
import {
  getCurrentPregnancy,
  savePregnancyDate as persistPregnancyDate,
} from "../lib/api/pregnancy";
import type { Pregnancy } from "../lib/api/types";

export default function HomePage() {
  const router = useRouter();
  const { user, status, error: authError } = useAuth();
  const [lastPeriod, setLastPeriod] = useState("");
  const [pregnancy, setPregnancy] = useState<Pregnancy | null>(null);
  const [isLoadingPregnancy, setIsLoadingPregnancy] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const pregnancyStats = getPregnancyStats(lastPeriod);

  useEffect(() => {
    if (status === "unauthenticated") {
      // Protected data is not loaded until the auth provider confirms a user.
      router.replace("/sign-in");
      return;
    }

    if (status !== "authenticated") return;

    let cancelled = false;
    getCurrentPregnancy()
      .then((currentPregnancy) => {
        if (cancelled) return;
        setPregnancy(currentPregnancy);
        setLastPeriod(
          currentPregnancy?.lastPeriodDate
            ? currentPregnancy.lastPeriodDate.slice(0, 10)
            : "",
        );
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        if (error instanceof ApiError && error.status === 404) {
          setPregnancy(null);
          setLastPeriod("");
          return;
        }
        setSaveMessage(
          error instanceof Error ? error.message : "تعذر تحميل بيانات الحمل.",
        );
      })
      .finally(() => {
        if (!cancelled) setIsLoadingPregnancy(false);
      });

    return () => {
      cancelled = true;
    };
  }, [router, status]);

  useEffect(() => {
    if (isLoadingPregnancy || !window.location.hash) return;

    const targetId = window.location.hash.slice(1);
    document.getElementById(targetId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [isLoadingPregnancy]);

  async function savePregnancyDate() {
    if (!user || !lastPeriod) return;

    // The pregnancy record already exists if the dashboard received it; the
    // API uses that fact to choose the create or update behavior.
    setIsSaving(true);
    setSaveMessage("");

    try {
      const savedPregnancy = await persistPregnancyDate(
        lastPeriod,
        pregnancy !== null,
      );
      setPregnancy(savedPregnancy);
      setLastPeriod(savedPregnancy.lastPeriodDate.slice(0, 10));
      setSaveMessage("تم حفظ التاريخ بنجاح");
    } catch (error) {
      setSaveMessage(
        error instanceof Error ? error.message : "تعذر حفظ التاريخ",
      );
    } finally {
      setIsSaving(false);
    }
  }

  if (status === "loading") return <PageSkeleton />;

  if (status === "error") {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-[#121214] text-[#f5eef0] flex items-center justify-center"
      >
        {authError ??
          "تعذر الاتصال بالخادم للتحقق من الحساب. أعيدي تحميل الصفحة."}
      </main>
    );
  }

  if (!user) {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-[#121214] text-[#f5eef0] flex items-center justify-center px-6 "
      >
        <div className="text-center">
          <h1 className="mb-3 text-2xl font-bold">
            يجب تسجيل الدخول للوصول إلى لوحة الحمل
          </h1>
          <p className="mb-6 text-[#bdb5ba]">
            قم بتسجيل الدخول أولاً لعرض بيانات الحمل والرحلة الأسبوعية.
          </p>
          <Link
            href="/sign-in"
            className="rounded-lg bg-[#6e2b3e] px-6 py-3 font-bold text-[#fff5f6]"
          >
            تسجيل الدخول
          </Link>
        </div>
      </main>
    );
  }

  if (isLoadingPregnancy) {
    return <PageSkeleton />;
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#121214] text-[#f5eef0] antialiased "
    >
      <div
        id="app-wrapper"
        className="relative mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col overflow-x-hidden bg-[#121214] pb-24 lg:border-x lg:border-[#302a2d]"
      >
        <DashboardHeader
          userName={user.name}
          pregnancyStats={pregnancyStats}
        />

        <section className="grid w-full grid-cols-1 items-start gap-4 px-4 pb-6 pt-4 sm:gap-5 lg:px-8 xl:grid-cols-12 xl:gap-6">
          <PregnancyDateCalculator
            lastPeriod={lastPeriod}
            pregnancyStats={pregnancyStats}
            isSaving={isSaving}
            saveMessage={saveMessage}
            onDateChange={setLastPeriod}
            onSave={savePregnancyDate}
          />
          <PregnancyProgressCard pregnancyStats={pregnancyStats} />
        </section>
        <ChildrenDashboard />
      </div>
    </main>
  );
}
