import GrowthJourney from "../components/child-journey/GrowthJourney";
import { createPageMetadata } from "../lib/seo";

export const metadata = createPageMetadata({
  title: "مراحل نمو الطفل",
  description:
    "تابعي تطور طفلك من الأسابيع الأولى وحتى سنوات الطفولة، مع معلومات عن النمو والرعاية.",
  path: "/child-journey",
  keywords: ["نمو الطفل", "مراحل نمو الطفل", "رعاية الطفل"],
});

export default function ChildJourneyPage() {
  return <GrowthJourney />;
}
