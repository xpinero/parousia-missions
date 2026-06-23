import { useTranslations } from "next-intl";
import { PageHero } from "@/components/ui/PageHero";
import { AboutNav } from "@/components/about/AboutNav";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";

const beliefKeys = [
  "scripture",
  "salvation",
  "secondComing",
  "holisticHealth",
  "trueEducation",
  "threeAngels",
  "service",
  "selfSupport",
] as const;

export default function BeliefsPage() {
  const t = useTranslations("beliefs");

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} />
      <AboutNav />

      <Section>
        <FadeIn>
          <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-warm-gray">
            {t("intro")}
          </p>
        </FadeIn>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2">
          {beliefKeys.map((key, i) => (
            <FadeIn key={key} delay={i * 0.05}>
              <Card hover>
                <h2 className="text-lg font-bold text-forest">{t(`items.${key}.title`)}</h2>
                <p className="mt-3 text-sm leading-relaxed text-warm-gray">
                  {t(`items.${key}.body`)}
                </p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section className="bg-forest py-16">
        <FadeIn>
          <blockquote className="mx-auto max-w-3xl text-center">
            <p className="font-serif text-xl italic text-cream md:text-2xl">
              &ldquo;{t("closingQuote")}&rdquo;
            </p>
            <cite className="mt-4 block text-sm font-semibold text-gold not-italic">
              — {t("closingReference")}
            </cite>
          </blockquote>
        </FadeIn>
      </Section>
    </>
  );
}
