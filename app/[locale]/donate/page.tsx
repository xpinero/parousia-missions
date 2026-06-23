import { useTranslations } from "next-intl";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { siteConfig } from "@/lib/site";

const whyKeys = ["health", "training", "agriculture", "media"] as const;

const methodIcons = {
  paypal: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  ),
  mobile: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
  ),
  bank: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  ),
  contact: (
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  ),
};

const methods = [
  { key: "paypal", icon: "paypal" as const, hasLink: !!siteConfig.donate.paypal },
  { key: "mobileMoney", icon: "mobile" as const, hasValue: !!siteConfig.donate.mobileMoney },
  { key: "bank", icon: "bank" as const },
  { key: "international", icon: "contact" as const },
];

export default function DonatePage() {
  const t = useTranslations("donate");
  const tCommon = useTranslations("common");

  return (
    <>
      <PageHero
        title={t("title")}
        subtitle={t("subtitle")}
        gradient="from-gold/90 to-amber-700"
      />

      <Section>
        <FadeIn>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold text-forest">{t("why.title")}</h2>
            <p className="mt-4 leading-relaxed text-warm-gray">{t("why.body")}</p>
          </div>
        </FadeIn>

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {whyKeys.map((key, i) => (
            <FadeIn key={key} delay={i * 0.05}>
              <Card className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/20 text-forest">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <p className="text-sm text-forest">{t(`why.${key}`)}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <h2 className="mb-4 text-center text-2xl font-bold text-forest">
          {t("methods.title")}
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-center text-warm-gray">
          {t("methods.subtitle")}
        </p>

        <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2">
          {methods.map((method, i) => (
            <FadeIn key={method.key} delay={i * 0.08}>
              <Card className="flex h-full flex-col text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-forest text-cream">
                  <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {methodIcons[method.icon]}
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-forest">
                  {t(`methods.${method.key}.title`)}
                </h3>
                <p className="mt-2 flex-1 text-sm text-warm-gray">
                  {t(`methods.${method.key}.desc`)}
                </p>

                {method.key === "paypal" && siteConfig.donate.paypal && (
                  <div className="mt-6">
                    <Button href={siteConfig.donate.paypal} variant="primary" external>
                      {tCommon("donateNow")}
                    </Button>
                  </div>
                )}

                {method.key === "paypal" && !siteConfig.donate.paypal && (
                  <p className="mt-6 text-sm italic text-warm-gray">{t("placeholder")}</p>
                )}

                {method.key === "mobileMoney" && siteConfig.donate.mobileMoney && (
                  <p className="mt-6 rounded-xl bg-cream px-4 py-3 font-mono text-sm font-semibold text-forest">
                    {siteConfig.donate.mobileMoney}
                  </p>
                )}

                {method.key === "mobileMoney" && !siteConfig.donate.mobileMoney && (
                  <div className="mt-6">
                    <Button href="/contact" variant="outline">
                      {t("methods.contact")}
                    </Button>
                  </div>
                )}

                {(method.key === "bank" || method.key === "international") && (
                  <div className="mt-6">
                    <Button href="/contact" variant="outline">
                      {t("methods.contact")}
                    </Button>
                  </div>
                )}
              </Card>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section>
        <FadeIn>
          <div className="mx-auto max-w-3xl rounded-2xl bg-forest p-8 text-center text-cream md:p-12">
            <h2 className="text-xl font-bold md:text-2xl">{t("taxNote.title")}</h2>
            <p className="mt-4 text-cream/80">{t("taxNote.body")}</p>
            <div className="mt-6">
              <Button href="/contact" variant="primary">
                {tCommon("contactUs")}
              </Button>
            </div>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
