import { useTranslations } from "next-intl";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import type { ProgramKey } from "@/lib/programs";

interface ProgramPageProps {
  programKey: ProgramKey;
  serviceKeys: string[];
  extraContent?: React.ReactNode;
  gradient?: string;
}

export function ProgramPage({
  programKey,
  serviceKeys,
  extraContent,
  gradient,
}: ProgramPageProps) {
  const t = useTranslations(`programs.${programKey}`);
  const tCta = useTranslations("programs.cta");
  const tCommon = useTranslations("common");

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} gradient={gradient} />

      <Section>
        <FadeIn>
          <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-warm-gray">
            {t("overview")}
          </p>
        </FadeIn>
        {extraContent}
      </Section>

      <Section className="bg-white">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceKeys.map((key, i) => (
            <FadeIn key={key} delay={i * 0.05}>
              <Card className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-sm font-medium text-forest">
                  {t(`services.${key}`)}
                </p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Section>

      <section className="bg-gradient-to-r from-forest to-forest-light py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-2xl font-bold text-cream md:text-3xl">
              {tCta("title")}
            </h2>
            <p className="mt-4 text-cream/80">{tCta("subtitle")}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/donate" variant="primary">
                {tCommon("donateNow")}
              </Button>
              <Button href="/contact" variant="outline" className="!border-cream !text-cream hover:!bg-cream hover:!text-forest">
                {tCommon("contactUs")}
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
