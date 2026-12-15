"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import GrowthStageEditor from "../components/admin/GrowthStageEditor";
import GrowthStageListSidebar from "../components/admin/GrowthStageListSidebar";
import WeekContentEditor, {
  type WeekEditorMessage,
} from "../components/admin/WeekContentEditor";
import WeekListSidebar from "../components/admin/WeekListSidebar";
import { useAuth } from "../components/auth/AuthProvider";
import PageSkeleton from "../components/ui/PageSkeleton";
import { getGrowthStages, updateGrowthStage } from "../lib/api/growth";
import { getWeeks, updateWeek } from "../lib/api/weeks";
import type { GrowthStage, PregnancyWeek } from "../lib/api/types";
import type { WeekFieldName } from "../components/admin/week-editor-fields";

type GrowthFieldName = Exclude<keyof GrowthStage, "id">;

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
  const [growthStages, setGrowthStages] = useState<GrowthStage[]>([]);
  const [selectedStageId, setSelectedStageId] = useState(1);
  const [growthStage, setGrowthStage] = useState<GrowthStage | null>(null);
  const [search, setSearch] = useState("");
  const [growthSearch, setGrowthSearch] = useState("");
  const [activeEditor, setActiveEditor] = useState<"pregnancy" | "growth">(
    "pregnancy",
  );
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingGrowth, setIsLoadingGrowth] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isSavingGrowth, setIsSavingGrowth] = useState(false);
  const [message, setMessage] = useState<WeekEditorMessage | null>(null);
  const [growthMessage, setGrowthMessage] =
    useState<WeekEditorMessage | null>(null);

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

    // Pregnancy weeks and child-growth stages are independent resources, so
    // they are loaded separately and keep separate loading/error states.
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

    getGrowthStages()
      .then((stageData) => {
        setGrowthStages(stageData);
        if (stageData.length > 0) {
          setSelectedStageId(stageData[0].id);
          setGrowthStage(stageData[0]);
        }
      })
      .catch((error: unknown) =>
        setGrowthMessage({
          type: "error",
          text:
            error instanceof Error
              ? error.message
              : "تعذر تحميل مراحل نمو الطفل",
        }),
      )
      .finally(() => setIsLoadingGrowth(false));
  }, [isAdmin, router, status]);

  const filteredWeeks = useMemo(() => {
    const query = search.trim();
    if (!query) return weeks;

    return weeks.filter((item) =>
      item.weekNumber.replace("week_", "").includes(query),
    );
  }, [search, weeks]);

  const filteredGrowthStages = useMemo(() => {
    const query = growthSearch.trim().toLocaleLowerCase();
    if (!query) return growthStages;

    return growthStages.filter((stage) =>
      [
        String(stage.id),
        stage.year,
        stage.monthWeek,
        stage.timeUnit,
        stage.levelTitle,
      ]
        .join(" ")
        .toLocaleLowerCase()
        .includes(query),
    );
  }, [growthSearch, growthStages]);

  if (status === "loading") return <PageSkeleton />;

  if (status === "error") {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-[#121214] text-[#f5eef0] flex items-center justify-center"
      >
        {authError ?? "تعذر التحقق من الحساب."}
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

  function selectGrowthStage(stageId: number) {
    const nextStage = growthStages.find((item) => item.id === stageId);
    if (!nextStage) return;
    setSelectedStageId(stageId);
    setGrowthStage(nextStage);
    setGrowthMessage(null);
  }

  function updateGrowthField(name: GrowthFieldName, value: string) {
    setGrowthStage((current) =>
      current ? { ...current, [name]: value } : current,
    );
    setGrowthMessage(null);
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

  async function saveGrowthStage() {
    if (!growthStage) return;
    setIsSavingGrowth(true);
    setGrowthMessage(null);

    try {
      const savedStage = await updateGrowthStage(growthStage);
      setGrowthStage(savedStage);
      setGrowthStages((current) =>
        current.map((item) =>
          item.id === selectedStageId ? savedStage : item,
        ),
      );
      setGrowthMessage({
        type: "success",
        text: "تم حفظ تغييرات مرحلة النمو بنجاح",
      });
    } catch (error) {
      setGrowthMessage({
        type: "error",
        text:
          error instanceof Error ? error.message : "تعذر حفظ مرحلة النمو",
      });
    } finally {
      setIsSavingGrowth(false);
    }
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen overflow-x-hidden bg-[#121214] text-[#f5eef0] pb-10"
    >
      <div className="mx-auto flex min-h-screen w-full max-w-[1440px] flex-col px-3 py-4 sm:px-6 sm:py-5 lg:px-10 lg:py-8">
        <header className="relative mb-6 overflow-hidden rounded-3xl border border-[#633642]/50 bg-gradient-to-br from-[#32202a] via-[#211f26] to-[#18171c] p-5 shadow-2xl shadow-black/20 sm:mb-8 sm:p-7 lg:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-12 -top-20 size-56 rounded-full bg-[#8c354e]/15 blur-3xl"
          />
          <div className="relative flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full border border-[#633642] bg-[#3a2027] px-3 py-1 text-xs font-semibold text-[#ffb2be]">
                <span className="material-symbols-outlined text-[16px]">
                  edit_note
                </span>
                مركز إدارة المحتوى
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#f5eef0] sm:text-3xl lg:text-4xl">
                إدارة محتوى الرحلات
              </h1>
              <p className="mt-2 max-w-2xl text-xs leading-6 text-[#bdb5ba] sm:text-sm sm:leading-7">
                عدّلي محتوى أسابيع الحمل ومراحل نمو الطفل من مساحة واحدة.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Link
                href="/dashboard"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#633642] bg-[#211f24]/80 px-4 py-3 text-sm font-bold text-[#ffb2be] transition hover:bg-[#3a2027] sm:w-auto"
              >
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
                العودة للوحة الرئيسية
              </Link>
            </div>
          </div>
        </header>

        <nav
          aria-label="اختيار نوع المحتوى"
          className="mb-5 grid grid-cols-2 gap-2 rounded-2xl border border-[#302a2d] bg-[#1a191d] p-2 sm:mb-6 sm:max-w-xl sm:gap-3 sm:p-3"
        >
          <button
            aria-pressed={activeEditor === "pregnancy"}
            className={`flex min-h-12 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold transition sm:text-base ${
              activeEditor === "pregnancy"
                ? "bg-[#8c354e] text-[#fff5f6] shadow-lg shadow-[#8c354e]/20"
                : "text-[#bdb5ba] hover:bg-[#28252b] hover:text-[#f5eef0]"
            }`}
            onClick={() => setActiveEditor("pregnancy")}
            type="button"
          >
            <span className="material-symbols-outlined text-xl">
              calendar_month
            </span>
            أسابيع الحمل
          </button>
          <button
            aria-pressed={activeEditor === "growth"}
            className={`flex min-h-12 items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-bold transition sm:text-base ${
              activeEditor === "growth"
                ? "bg-[#8c354e] text-[#fff5f6] shadow-lg shadow-[#8c354e]/20"
                : "text-[#bdb5ba] hover:bg-[#28252b] hover:text-[#f5eef0]"
            }`}
            onClick={() => setActiveEditor("growth")}
            type="button"
          >
            <span className="material-symbols-outlined text-xl">child_care</span>
            مراحل نمو الطفل
          </button>
        </nav>

        <section className="grid min-w-0 flex-1 gap-4 sm:gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          {activeEditor === "pregnancy" ? (
            <>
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
            </>
          ) : (
            <>
              <GrowthStageListSidebar
                stages={growthStages}
                filteredStages={filteredGrowthStages}
                selectedStageId={selectedStageId}
                search={growthSearch}
                isLoading={isLoadingGrowth}
                onSearchChange={setGrowthSearch}
                onSelectStage={selectGrowthStage}
              />
              <div className="min-w-0">
                {growthStage ? (
                  <GrowthStageEditor
                    stage={growthStage}
                    isLoading={isLoadingGrowth}
                    isSaving={isSavingGrowth}
                    message={growthMessage}
                    onFieldChange={updateGrowthField}
                    onSave={saveGrowthStage}
                  />
                ) : (
                  <div
                    className="grid min-h-48 place-items-center rounded-2xl border border-[#302a2d] bg-[#211f26] p-6 text-center text-[#bdb5ba]"
                    role={growthMessage?.type === "error" ? "alert" : "status"}
                  >
                    {isLoadingGrowth
                      ? <div aria-hidden="true" className="skeleton h-5 w-2/3" />
                      : growthMessage?.text || "لا توجد مراحل نمو متاحة للتعديل."}
                  </div>
                )}
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
