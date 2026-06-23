import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { AboutNav } from "@/components/about/AboutNav";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";

const aboutSections = [
  { href: "/about/who-we-are", key: "whoWeAre", icon: "👥" },
  { href: "/about/beliefs", key: "beliefs", icon: "✝️" },
  { href: "/about/staff", key: "staff", icon: "🤝" },
] as const;

export default function AboutPage() {
  const t = useTranslations("aboutHub");

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} />
      <AboutNav />

      <Section>
        <FadeIn>
          <div className="mx-auto mb-12 flex justify-center">
            <Image
              src="/images/logo-full.png"
              alt="Parousia Mission"
              width={400}
              height={120}
              className="h-auto w-full max-w-md object-contain"
            />
          </div>
          <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-warm-gray">
            {t("intro")}
          </p>
        </FadeIn>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
          {aboutSections.map((section, i) => (
            <FadeIn key={section.key} delay={i * 0.1}>
              <Link href={section.href} className="group block h-full">
                <Card hover className="h-full text-center">
                  <span className="text-3xl" role="img" aria-hidden="true">
                    {section.icon}
                  </span>
                  <h2 className="mt-4 text-xl font-bold text-forest">
                    {t(`sections.${section.key}.title`)}
                  </h2>
                  <p className="mt-2 text-sm text-warm-gray">
                    {t(`sections.${section.key}.desc`)}
                  </p>
                  <span className="mt-4 inline-block text-sm font-semibold text-forest-light group-hover:text-gold">
                    {t("learnMore")} →
                  </span>
                </Card>
              </Link>
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  );
}
