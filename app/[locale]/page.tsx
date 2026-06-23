import { Hero } from "@/components/home/Hero";
import { ImpactStats } from "@/components/home/ImpactStats";
import { UpcomingSchedules } from "@/components/schedules/UpcomingSchedules";
import { ProgramGrid } from "@/components/home/ProgramGrid";
import { MinistryHighlights } from "@/components/home/MinistryHighlights";
import { NewsPreview } from "@/components/home/NewsPreview";
import { ScriptureSection } from "@/components/home/ScriptureSection";
import { CtaSection } from "@/components/home/CtaSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ImpactStats />
      <UpcomingSchedules />
      <ProgramGrid />
      <MinistryHighlights />
      <NewsPreview />
      <ScriptureSection />
      <CtaSection />
    </>
  );
}
