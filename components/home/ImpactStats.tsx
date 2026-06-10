import { useTranslations } from "next-intl";
import { FadeIn } from "@/components/ui/FadeIn";

const statKeys = [
  { label: "programs", count: "programsCount" },
  { label: "ministries", count: "ministriesCount" },
  { label: "communities", count: "communitiesCount" },
  { label: "missionaries", count: "missionariesCount" },
] as const;

export function ImpactStats() {
  const t = useTranslations("home.stats");

  return (
    <section className="border-b border-forest/10 bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {statKeys.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.1}>
              <div className="text-center">
                <p className="text-3xl font-bold text-forest md:text-4xl">
                  {t(stat.count)}
                </p>
                <p className="mt-1 text-sm text-warm-gray">{t(stat.label)}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
