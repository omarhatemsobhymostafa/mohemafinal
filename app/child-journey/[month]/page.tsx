import Link from "next/link";
import { notFound } from "next/navigation";
import ChildStageSelector from "../../components/child-journey/ChildStageSelector";
import { childDevelopmentStages } from "../../lib/data/child-development";
import { createPageMetadata } from "../../lib/seo";

type ChildJourneyPageProps = {
  params: Promise<{ month: string }>;
};

export function generateStaticParams() {
  return childDevelopmentStages.map((stage) => ({
    month: String(stage.id),
  }));
}

function getStage(stageNumber: string) {
  if (!/^\d+$/.test(stageNumber)) notFound();
  const stage = childDevelopmentStages.find(
    (item) => item.id === Number(stageNumber),
  );
  if (!stage) notFound();
  return stage;
}

export async function generateMetadata({ params }: ChildJourneyPageProps) {
  const { month: stageNumber } = await params;
  const stage = getStage(stageNumber);
  return createPageMetadata({
    title: `المرحلة ${stage.id} · ${stage.stageName}`,
    description: stage.intro ?? stage.levelTitle,
    path: `/child-journey/${stage.id}`,
    keywords: [stage.stageName, stage.ageLabel, "نمو الطفل"],
    type: "article",
  });
}

export default async function ChildJourneyStagePage({
  params,
}: ChildJourneyPageProps) {
  const { month: stageNumber } = await params;
  const stage = getStage(stageNumber);
  const previousStage = stage.id - 1;
  const nextStage = stage.id + 1;
  const developmentAreas = [
    { title: "التطور الجسدي", icon: "accessibility_new", content: stage.physicalUpgrade },
    { title: "التطور الحسي", icon: "visibility", content: stage.sensoryUpgrade },
    { title: "التطور الاجتماعي", icon: "groups", content: stage.socialUpgrade },
    { title: "النمو والتعلم", icon: "trending_up", content: stage.growth },
  ];
  const careAreas = [
    { title: "الرضاعة والتغذية", icon: "child_friendly", content: stage.breastfeeding },
    { title: "النوم الآمن", icon: "bedtime", content: stage.sleeping },
    { title: "الصحة", icon: "health_and_safety", content: stage.health },
    { title: "الرعاية والسلامة", icon: "favorite", content: stage.care },
  ];

  return (
    <main dir="rtl" className="min-h-screen bg-background pb-20 text-on-background">
      <div className="mx-auto grid w-full min-w-0 max-w-3xl gap-4 px-3 pt-6 sm:gap-5 sm:px-5 sm:pt-8 md:px-6 md:pt-12">
        <header>
          <p className="mb-2 text-sm font-medium text-primary">
            رحلة طفلك · المرحلة {stage.id}
          </p>
          <h1 className="text-2xl font-bold text-on-surface sm:text-3xl md:text-4xl">
            المرحلة {stage.id}
          </h1>
          <p className="mt-3 leading-6 text-on-surface-variant sm:leading-7">
            {stage.stageName} · {stage.ageLabel}. يختلف الأطفال في توقيت اكتساب المهارات.
            هذه المعلومات ليست تشخيصًا أو بديلًا عن استشارة طبيب الأطفال.
          </p>
        </header>

        <ChildStageSelector currentStage={stage.id} />

        <section className="grid min-w-0 gap-4 rounded-2xl border border-outline-variant bg-surface-container p-4 sm:gap-5 sm:p-6 md:p-8">
          <div className="flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary-container text-on-primary-container">
              <span className="material-symbols-outlined text-2xl">child_care</span>
            </div>
            <div>
              <p className="text-sm text-primary">
                المرحلة {stage.id} · {stage.stageName} · {stage.year}
              </p>
              <h2 className="text-xl font-bold text-on-surface">{stage.stageName}</h2>
              <p className="text-xs text-on-surface-variant">{stage.ageLabel}</p>
            </div>
          </div>

          {stage.intro && (
            <p className="whitespace-pre-line leading-6 text-on-surface-variant sm:leading-7">
              {stage.intro}
            </p>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            {developmentAreas.filter((area) => area.content).map((area) => (
              <article
                className="grid content-start gap-2 rounded-xl border border-outline-variant bg-surface-container-low p-3 sm:p-4"
                key={area.title}
              >
                <h3 className="flex items-center gap-2 font-semibold text-on-surface">
                  <span className="material-symbols-outlined text-primary">{area.icon}</span>
                  {area.title}
                </h3>
                <p className="whitespace-pre-line leading-6 text-on-surface-variant sm:leading-7">{area.content}</p>
              </article>
            ))}
          </div>

          <section className="grid gap-3">
            <h3 className="text-lg font-bold text-on-surface">الرعاية اليومية</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {careAreas.filter((area) => area.content).map((area) => (
                <article
                  className="grid content-start gap-2 rounded-xl border border-outline-variant bg-surface-container-low p-3 sm:p-4"
                  key={area.title}
                >
                  <h4 className="flex items-center gap-2 font-semibold text-on-surface">
                    <span className="material-symbols-outlined text-secondary">{area.icon}</span>
                    {area.title}
                  </h4>
                  <p className="whitespace-pre-line leading-6 text-on-surface-variant sm:leading-7">{area.content}</p>
                </article>
              ))}
            </div>
          </section>

          {stage.recommendedActivity && (
            <article className="rounded-xl border border-outline-variant bg-surface-container-low p-3 sm:p-4">
              <h3 className="flex items-center gap-2 font-semibold text-on-surface">
                <span className="material-symbols-outlined text-primary">sports_esports</span>
                نشاط مقترح
              </h3>
              <p className="mt-2 whitespace-pre-line leading-6 text-on-surface-variant sm:leading-7">
                {stage.recommendedActivity}
              </p>
            </article>
          )}

          {stage.faqs && (
            <article className="rounded-xl border border-outline-variant bg-surface-container-low p-3 sm:p-4">
              <h3 className="flex items-center gap-2 font-semibold text-on-surface">
                <span className="material-symbols-outlined text-primary">quiz</span>
                سؤال شائع
              </h3>
              <p className="mt-2 whitespace-pre-line leading-6 text-on-surface-variant sm:leading-7">
                {stage.faqs}
              </p>
            </article>
          )}

          {stage.finalMessage && (
            <p className="whitespace-pre-line rounded-xl bg-primary-container/15 p-3 leading-6 text-on-surface sm:p-4 sm:leading-7">
              {stage.finalMessage}
            </p>
          )}
        </section>

        <nav aria-label="التنقل بين مراحل النمو" className="grid grid-cols-2 gap-3">
          {previousStage >= 1 ? (
            <Link
              className="flex min-h-12 items-center justify-center rounded-xl border border-outline-variant bg-surface-container px-4 py-3 text-sm font-semibold text-on-surface"
              href={`/child-journey/${previousStage}`}
            >
              المرحلة السابقة
            </Link>
          ) : (
            <Link
              className="flex min-h-12 items-center justify-center rounded-xl border border-outline-variant bg-surface-container px-4 py-3 text-sm font-semibold text-on-surface"
              href="/child-journey"
            >
              جميع المراحل
            </Link>
          )}
          {nextStage <= childDevelopmentStages.length ? (
            <Link
              className="flex min-h-12 items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-on-primary"
              href={`/child-journey/${nextStage}`}
            >
              المرحلة التالية
            </Link>
          ) : (
            <Link
              className="flex min-h-12 items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-on-primary"
              href="/child-journey"
            >
              جميع المراحل
            </Link>
          )}
        </nav>
      </div>
    </main>
  );
}
