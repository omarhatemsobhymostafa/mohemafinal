
import WeekSelector from "../components/journey/WeekSelector";
import { createPageMetadata } from "../lib/seo";

export const metadata = createPageMetadata({
  title: "الحمل أسبوعًا بأسبوع",
  description:
    "تابعي الحمل أسبوعًا بأسبوع وتعرّفي على نمو الجنين، والتغيرات التي قد تطرأ على جسمكِ، ونصائح كل مرحلة.",
  path: "/journey",
  keywords: [
    "الحمل أسبوعًا بأسبوع",
    "متابعة الحمل",
    "مراحل الحمل",
    "تطور الجنين",
    "أعراض الحمل",
    "نصائح الحمل",
    "Femora",
  ],
  type: "website",
});

export default async function JourneyPage() {
  return (
    <main className="pb-32 lg:pb-12">
      <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:gap-8 lg:px-8 lg:py-12">
        {/* عنوان الصفحة */}
        <div className="max-w-3xl">
          <p className="mb-2 text-sm font-medium text-primary">
            رحلتك الجميلة
          </p>

          <h1 className="text-3xl font-bold text-on-surface md:text-4xl">
            الحمل أسبوعًا بأسبوع
          </h1>

          <p className="mt-3 text-base leading-7 text-on-surface-variant">
            تابعي تطورات طفلك والتغيرات التي تحدث لجسمك خلال رحلة الحمل.
          </p>
        </div>

        {/* اختيار الأسبوع */}
        <WeekSelector />
      </div>
    </main>
  );
}
