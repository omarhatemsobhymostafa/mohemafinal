import Link from "next/link";
import ChildStageSelector from "../components/child-journey/ChildStageSelector";
import { createPageMetadata } from "../lib/seo";

export const metadata = createPageMetadata({
  title: "مراحل نمو الطفل",
  description:
    "دليل عام لمراحل نمو الطفل من حديثي الولادة حتى عمر ست سنوات، مع أفكار للتفاعل والرعاية.",
  path: "/child-journey",
  keywords: ["نمو الطفل", "مراحل نمو الطفل", "العام الأول للطفل"],
});

export default function ChildJourneyPage() {
  return (
    <main dir="rtl">
      <div className="container mx-auto grid gap-6 px-4 py-8">
        <header>
          <p className="mb-2 text-sm font-medium text-primary">رحلة طفلك</p>
          <h1 className="text-3xl font-bold text-on-surface md:text-4xl">
            مراحل نمو الطفل
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-7 text-on-surface-variant">
            تصفحي 32 مرحلة من حديثي الولادة حتى عمر ست سنوات، مع معلومات عن النمو
            والرعاية وأفكار للتفاعل. تختلف وتيرة النمو من طفل لآخر، وهذه المعلومات
            ليست تشخيصًا أو بديلًا عن استشارة طبيب الأطفال.
          </p>
        </header>

        <ChildStageSelector />

        <Link
          className="w-fit rounded-xl border border-outline-variant bg-surface-container px-4 py-3 text-sm font-semibold text-on-surface hover:border-primary/60"
          href="/dashboard"
        >
          العودة إلى لوحة التحكم
        </Link>
      </div>
    </main>
  );
}
