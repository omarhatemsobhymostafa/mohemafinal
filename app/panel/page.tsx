"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import WeekContentEditor, {
  type WeekEditorMessage,
} from "../components/admin/WeekContentEditor";
import WeekListSidebar from "../components/admin/WeekListSidebar";
import { useAuth } from "../components/auth/AuthProvider";
import { getWeeks, updateWeek } from "../lib/api/weeks";
import type { PregnancyWeek } from "../lib/api/types";
import type { WeekFieldName } from "../components/admin/week-editor-fields";

const emptyWeek = (weekNumber = "week_1"): PregnancyWeek => ({
  weekNumber,
  babySize: "",
  WhappenInBody: "",
  sympotyms: "",
  babyLooks: "",
  option1: "",
  option2: "",
});

export default function PanelPage() {
  const router = useRouter();
  const { user, status, error: authError } = useAuth();
  const [weeks, setWeeks] = useState<PregnancyWeek[]>([]);
  const [selectedWeek, setSelectedWeek] = useState("week_1");
  const [week, setWeek] = useState<PregnancyWeek>(emptyWeek());
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<WeekEditorMessage | null>(null);

  const isAdmin = user?.role === "admin";

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/sign-in");
      return;
    }

    if (status === "authenticated" && !isAdmin) {
      router.replace("/dashboard");
      return;
    }

    if (status !== "authenticated" || !isAdmin) return;

    getWeeks()
      .then((weekData) => {
        setWeeks(weekData);
        if (weekData.length > 0) {
          const firstWeek = weekData[0];
          setSelectedWeek(firstWeek.weekNumber);
          setWeek(firstWeek);
        }
      })
      .catch((error: unknown) =>
        setMessage({
          type: "error",
          text:
            error instanceof Error
              ? error.message
              : "تعذر تحميل بيانات الأسابيع",
        }),
      )
      .finally(() => setIsLoading(false));
  }, [isAdmin, router, status]);

  const filteredWeeks = useMemo(() => {
    const query = search.trim();
    if (!query) return weeks;

    return weeks.filter((item) =>
      item.weekNumber.replace("week_", "").includes(query),
    );
  }, [search, weeks]);

  if (status === "loading" || status === "error") {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-[#121214] text-[#f5eef0] flex items-center justify-center"
      >
        {status === "loading"
          ? "جارٍ التحقق من تسجيل الدخول..."
          : authError ?? "تعذر التحقق من الحساب."}
      </main>
    );
  }

  if (!isAdmin) {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-[#121214] text-[#f5eef0] flex items-center justify-center"
      >
        غير مسموح لك بالدخول إلى لوحة الإدارة.
      </main>
    );
  }

  function selectWeek(weekNumber: string) {
    const nextWeek = weeks.find((item) => item.weekNumber === weekNumber);
    if (!nextWeek) return;
    setSelectedWeek(weekNumber);
    setWeek(nextWeek);
    setMessage(null);
  }

  function updateField(name: WeekFieldName, value: string) {
    setWeek((current) => ({ ...current, [name]: value }));
    setMessage(null);
  }

  async function saveWeek() {
    setIsSaving(true);
    setMessage(null);

    try {
      const savedWeek = await updateWeek(selectedWeek, week);
      setWeek(savedWeek);
      setWeeks((current) =>
        current.map((item) =>
          item.weekNumber === selectedWeek ? savedWeek : item,
        ),
      );
      setMessage({ type: "success", text: "تم حفظ تغييرات الأسبوع بنجاح" });
    } catch (error) {
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "تعذر حفظ التغييرات",
      });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen overflow-x-hidden bg-[#121214] text-[#f5eef0] pb-10"
    >
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-3 py-4 sm:px-6 sm:py-5 lg:px-10 lg:py-8">
        <header className="mb-6 flex flex-col gap-4 border-b border-[#302a2d] pb-5 sm:mb-8 sm:gap-5 sm:pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full border border-[#633642] bg-[#3a2027] px-3 py-1 text-xs font-semibold text-[#ffb2be]">
              <span className="material-symbols-outlined text-[16px]">
                edit_note
              </span>
              مساحة الإدارة
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#f5eef0] sm:text-3xl lg:text-4xl">
              محرر أسابيع الحمل
            </h1>
            <p className="mt-2 max-w-2xl text-xs leading-6 text-[#bdb5ba] sm:text-sm sm:leading-7">
              حدّثي تفاصيل رحلة الحمل أسبوعاً بأسبوع من مكان واحد، مع معاينة
              سريعة للمحتوى قبل نشره.
            </p>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#633642] bg-[#211f24] px-4 py-3 text-sm font-bold text-[#ffb2be] transition hover:bg-[#3a2027] sm:w-auto"
          >
            <span className="material-symbols-outlined text-[18px]">
              arrow_forward
            </span>
            العودة للوحة الرئيسية
          </Link>
        </header>

        <section className="grid min-w-0 flex-1 gap-4 sm:gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          <WeekListSidebar
            weeks={weeks}
            filteredWeeks={filteredWeeks}
            selectedWeek={selectedWeek}
            search={search}
            isLoading={isLoading}
            onSearchChange={setSearch}
            onSelectWeek={selectWeek}
          />

          <div className="min-w-0">
            <WeekContentEditor
              week={week}
              selectedWeek={selectedWeek}
              isLoading={isLoading}
              isSaving={isSaving}
              message={message}
              onFieldChange={updateField}
              onSave={saveWeek}
            />
          </div>
        </section>
      </div>
    </main>
  );
}
