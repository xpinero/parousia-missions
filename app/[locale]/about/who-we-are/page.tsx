import Image from "next/image";
import { useTranslations } from "next-intl";
import { PageHero } from "@/components/ui/PageHero";
import { AboutNav } from "@/components/about/AboutNav";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";

const valueKeys = ["holistic", "service", "education", "hope"] as const;

export default function WhoWeArePage() {
  const t = useTranslations("about");

  return (
    <>
      <PageHero title={t("whoWeAre.title")} subtitle={t("whoWeAre.subtitle")} />
      <AboutNav />

      <Section>
        <FadeIn>
          <div className="mx-auto mb-10 flex justify-center">
            <Image
              src="/images/logo-full.png"
              alt="Parousia Mission"
              width={360}
              height={100}
              className="h-auto w-full max-w-sm object-contain"
            />
          </div>
        </FadeIn>
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
          <FadeIn>
            <h2 className="text-2xl font-bold text-forest">{t("mission.title")}</h2>
            <p className="mt-4 leading-relaxed text-warm-gray">{t("mission.body")}</p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="text-2xl font-bold text-forest">{t("vision.title")}</h2>
            <p className="mt-4 leading-relaxed text-warm-gray">{t("vision.body")}</p>
          </FadeIn>
        </div>
      </Section>

      <Section className="bg-white">
        <h2 className="mb-10 text-center text-3xl font-bold text-forest">
          {t("values.title")}
        </h2>
        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
          {valueKeys.map((key, i) => (
            <FadeIn key={key} delay={i * 0.1}>
              <Card hover>
                <h3 className="text-lg font-bold text-forest">
                  {t(`values.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-warm-gray">
                  {t(`values.${key}.body`)}
                </p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section>
        <FadeIn>
          <blockquote className="mx-auto max-w-3xl border-l-4 border-gold pl-6 italic text-warm-gray">
            <p className="text-lg">{t("whoWeAre.quote")}</p>
            <cite className="mt-4 block text-sm font-semibold not-italic text-forest">
              — {t("whoWeAre.quoteSource")}
            </cite>
          </blockquote>
        </FadeIn>
      </Section>
    </>
  );
}
