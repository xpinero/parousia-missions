import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { ministries } from "@/lib/programs";

export default function ProgramsPage() {
  const t = useTranslations("programsHub");
  const tPrograms = useTranslations("programs");
  const tCommon = useTranslations("common");

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} />

      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          {ministries.map((ministry, i) => (
            <FadeIn key={ministry.key} delay={i * 0.1}>
              <Link href={ministry.href} className="group block">
                <div
                  className={`rounded-2xl bg-gradient-to-br ${ministry.color} p-10 text-white transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl`}
                >
                  <h2 className="text-2xl font-bold">
                    {tPrograms(`${ministry.key}.title`)}
                  </h2>
                  <p className="mt-3 text-white/80">
                    {tPrograms(`${ministry.key}.subtitle`)}
                  </p>
                  <p className="mt-4 line-clamp-3 text-sm text-white/70">
                    {tPrograms(`${ministry.key}.overview`)}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-gold-light">
                    {tCommon("learnMore")} →
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  );
}
