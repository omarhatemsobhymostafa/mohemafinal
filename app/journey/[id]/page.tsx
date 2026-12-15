import WeekSelector from "../../components/journey/WeekSelector";
import Link from "next/link";
import { notFound } from "next/navigation";
import Ai from "../../components/dashboard/Ai";
import ScrollReavel from "../../components/ui/ScrollReavel";
import { BASE_URL, createPageMetadata } from "../../lib/seo";
import { API_BASE_URL } from "../../lib/api/config";
import type { PregnancyWeek } from "../../lib/api/types";

type WeekData = Omit<PregnancyWeek, "weekNumber">;
type Props = {
  params: Promise<{
    id: string;
  }>;
};

function getWeekNumberFromId(id: string) {
  const match = /^(?:week_)?(\d{1,2})$/.exec(id);
  if (!match) return null;

  const weekNumber = Number(match[1]);
  return weekNumber >= 1 && weekNumber <= 41 ? weekNumber : null;
}

export async function generateMetadata({
  params,
}: Props) {
  const { id } = await params;

  const weekNumber = getWeekNumberFromId(id);
  if (weekNumber === null) notFound();
  const title = `الأسبوع ${weekNumber} من الحمل`;

  const description = `تعرفي على تطورات الجنين في الأسبوع ${weekNumber} من الحمل، وأعراض الحمل وأهم النصائح التي تساعدك خلال هذه المرحلة.`;

  return createPageMetadata({
    title,
    description,
    path: `/journey/${weekNumber}`,

    keywords: [
      `الأسبوع ${weekNumber} من الحمل`,
      "الحمل",
      "تطور الجنين",
      "نصائح الحمل",
      "Femora",
    ],
    type: "article",
  });
}

export default async function JourneyPage({
  params,
}: Props) {
  const { id } = await params;
  const weekNo = getWeekNumberFromId(id);
  if (weekNo === null) notFound();

  const response = await fetch(`${API_BASE_URL}/api/v1/weeks/${weekNo}`, {
    cache: "no-store",
  });
  if (!response.ok && response.status !== 404) {
    throw new Error(`تعذر تحميل بيانات الأسبوع (${response.status})`);
  }
  const weekData = response.ok
    ? ((await response.json()) as WeekData | null)
    : null;

  if (!weekData) {
    return (
      <main
        dir="rtl"
        className="min-h-screen bg-background pb-32 text-on-background lg:pb-16"
      >
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:gap-8 lg:px-8 lg:py-12">
          <header className="max-w-3xl">
            <p className="mb-2 text-sm font-medium text-primary">
              رحلتك الجميلة
            </p>
            <h1 className="text-3xl font-bold text-on-surface md:text-4xl">
              الأسبوع {weekNo} من الحمل
            </h1>
          </header>

          <section
            className="grid gap-3 rounded-2xl border border-outline-variant bg-surface-container p-6"
            role="status"
          >
            <h2 className="text-lg font-bold text-on-surface">
              محتوى هذا الأسبوع غير متاح حاليًا
            </h2>
            <p className="leading-7 text-on-surface-variant">
              لم يرسل الخادم بيانات للأسبوع {weekNo}. يمكنكِ اختيار أسبوع آخر
              أو المحاولة لاحقًا.
            </p>
            <Link
              href="/journey"
              className="w-fit font-semibold text-primary underline underline-offset-4"
            >
              العودة إلى أسابيع الحمل
            </Link>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-background pb-32 text-on-background lg:pb-16"
    >
      <div className="mx-auto w-full max-w-6xl px-4 pt-7 sm:px-6 sm:pt-9 lg:px-8 lg:pt-12">

        {/* SEO Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              "@id": `${BASE_URL}/journey/${weekNo}#webpage`,
              name: `الأسبوع ${weekNo} من الحمل`,
              description: `تعرفي على تطورات الجنين في الأسبوع ${weekNo} من الحمل، وأعراض الحمل وأهم النصائح التي تساعدك خلال هذه المرحلة.`,
              url: `${BASE_URL}/journey/${weekNo}`,
              inLanguage: "ar",
              isPartOf: { "@id": `${BASE_URL}/#website` },
            }),
          }}
        />

        {/* عنوان الصفحة */}
        <div className="mb-8 max-w-3xl">
          <p className="mb-2 text-sm font-medium text-primary">
            رحلتك الجميلة
          </p>

          <h1 className="text-3xl font-bold text-on-surface md:text-4xl">
            الأسبوع {weekNo} من الحمل
          </h1>

          <p className="mt-3 text-base leading-7 text-on-surface-variant">
            تابعي تطورات طفلك والتغيرات التي تحدث لجسمك خلال رحلة الحمل.
          </p>
        </div>

        {/* اختيار الأسبوع */}
        <ScrollReavel>

          <WeekSelector  />
        </ScrollReavel>

        {/* الأسبوع الحالي */}
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6 mt-4">
        <ScrollReavel>

          <section className="h-full overflow-hidden rounded-2xl border border-outline-variant bg-surface-container">
            <div className="p-6 md:p-8">
 
              {/* عنوان الأسبوع */}
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-primary">
                    أنتِ الآن في
                  </p>

                  <h2 className="mt-1 text-3xl font-bold text-on-surface">
                    الأسبوع {weekNo}
                  </h2>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-container">
                  <span className="material-symbols-outlined text-3xl text-on-primary-container">
                    child_care
                  </span>
                </div>
              </div>



              {/* حجم الجنين */}
              <div className="mt-6">
                <h3 className="text-xl font-semibold text-on-surface">
                  {weekData.babySize.slice(0, 30)}...
                </h3>

                <p className="mt-2 leading-7 text-on-surface-variant">
                  {weekData.babySize}
                </p>
              </div>

            </div>
          </section>
        </ScrollReavel>

        {/* تطور الطفل */}
        <ScrollReavel>

          <section className="h-full rounded-2xl border border-outline-variant bg-surface-container p-6 md:p-8">
            <div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary-container">
                  <span className="material-symbols-outlined text-secondary">
                    child_friendly
                  </span>
                </div>

                <h2 className="text-xl font-bold text-on-surface">
                  تطور طفلك
                </h2>
              </div>

              <div className="mt-3 text-on-surface-variant">
                {weekData.babyLooks.split("\n").map((line: string, index: number) => (
                  <p key={index}>
                    {line}
                  </p>
                ))}
              </div>

            </div>
          </section>
        </ScrollReavel>

        {/* جسمك هذا الأسبوع */}
        <ScrollReavel>

          <section className="h-full rounded-2xl border border-outline-variant bg-surface-container p-6 md:p-8">
            <div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary-container">
                  <span className="material-symbols-outlined text-secondary">
                    woman
                  </span>
                </div>

                <h2 className="text-xl font-bold text-on-surface">
                  جسمك هذا الأسبوع
                </h2>
              </div>

              <div className="mt-3 text-on-surface-variant">
                {weekData.WhappenInBody.split("\n").map((line: string, index: number) => (
                  <p key={index}>
                    {line}
                  </p>
                ))}
              </div>

            </div>
          </section>
        </ScrollReavel>

        {/* الأعراض */}
        <ScrollReavel>

          <section className="h-full rounded-2xl border border-outline-variant bg-surface-container p-6 md:p-8">
            <div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary-container">
                  <span className="material-symbols-outlined text-secondary">
                    sick
                  </span>
                </div>

                <h2 className="text-xl font-bold text-on-surface">
                  الأعراض
                </h2>
              </div>

              <div className="mt-3 text-on-surface-variant">
                {weekData.sympotyms.split("\n").map((line: string, index: number) => (
                  <p key={index}>
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </section>
        </ScrollReavel>

        <ScrollReavel>
          <section>
            {weekData.option1 ? (<section className="rounded-2xl border border-outline-variant bg-surface-container p-6 md:p-8">
              <div>

                <div className="mt-3 text-on-surface-variant">
                  {weekData.option1.split("\n").map((line: string, index: number) => (
                    <p key={index}>
                      {line}
                    </p>
                  ))}
                </div>

              </div>
            </section>) : null
            }        {weekData.option2 ? (<section className="mt-5 rounded-2xl border border-outline-variant bg-surface-container p-6 md:p-8">
              <div>

                <div className="mt-3 text-on-surface-variant">
                                   {weekData.option2.split("\n").map((line: string, index: number) => (
                    <p key={index}>
                      {line}
                    </p>
                  ))}
                </div>

              </div>
            </section>) : null
            }
          </section>
        </ScrollReavel>
        </div>

        <Ai week={weekNo} />

        {/* التنقل بين الأسابيع */}
        <section className="mt-8 rounded-2xl border border-outline-variant bg-surface-container-lowest p-5">

          <h2 className="mb-4 text-center text-lg font-bold text-on-surface">
            التنقل بين الأسابيع
          </h2>

          <div className="grid grid-cols-2 gap-3">

            {/* الأسبوع السابق */}
            <Link
              href={`/journey/${Math.max(weekNo - 1, 1)}`}
              className="flex items-center justify-center gap-2 rounded-xl border border-outline-variant bg-surface-container px-4 py-3 text-sm font-semibold text-on-surface"
            >
              <span className="material-symbols-outlined">
                arrow_forward
              </span>

              الأسبوع السابق
            </Link>

            {/* الأسبوع التالي */}
            <Link
              href={`/journey/${Math.min(weekNo + 1, 41)}`}
              className="flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-on-primary"
            >
              الأسبوع التالي

              <span className="material-symbols-outlined">
                arrow_back
              </span>
            </Link>

          </div>
        </section>

      </div>

    </main>
  );
}
