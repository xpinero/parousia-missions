import { useTranslations } from "next-intl";
import { homeProgramKeys } from "@/lib/programs";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeader } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";

const programIcons: Record<string, string> = {
  yearRoundMission: "🌍",
  mobileTraining: "🎓",
  rise: "✝️",
  naturalTreatment30: "🌿",
  longTermTreatment: "💚",
  followUpTreatment: "🔄",
  communityService: "🤝",
  agricultureProgram: "🌾",
  bakery: "🍞",
  farmProducts: "🥬",
  christianMedia: "📺",
  parousiaEnterprise: "🏢",
  healthExpo: "🏥",
  literatureEvangelism: "📖",
  mediaEvangelism: "📡",
  prisonService: "🔑",
  trainingChildren: "👧",
  familyCounseling: "👨‍👩‍👧",
  childrenGuidance: "🧒",
};

export function ProgramGrid() {
  const t = useTranslations("home");
  const tPrograms = useTranslations("home.programs");

  return (
    <Section>
      <SectionHeader title={t("whatWeDo.title")} subtitle={t("whatWeDo.subtitle")} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {homeProgramKeys.map((key, i) => (
          <FadeIn key={key} delay={(i % 6) * 0.05}>
            <Card hover className="flex items-start gap-4">
              <span className="text-2xl" role="img" aria-hidden="true">
                {programIcons[key]}
              </span>
              <p className="text-sm font-medium text-forest">{tPrograms(key)}</p>
            </Card>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
