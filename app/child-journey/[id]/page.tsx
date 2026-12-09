import { notFound } from "next/navigation";
import GrowthJourney from "../../components/child-journey/GrowthJourney";

type GrowthStagePageProps = {
  params: Promise<{ id: string }>;
};

export default async function GrowthStagePage({
  params,
}: GrowthStagePageProps) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  const stageId = Number(id);
  if (!Number.isSafeInteger(stageId) || stageId < 1) notFound();

  return <GrowthJourney stageId={stageId} />;
}
