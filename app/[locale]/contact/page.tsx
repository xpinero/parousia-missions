import { useTranslations } from "next-intl";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { ContactForm } from "@/components/contact/ContactForm";
import { FadeIn } from "@/components/ui/FadeIn";
import { siteConfig } from "@/lib/site";

export default function ContactPage() {
  const t = useTranslations("contact");

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} />

      <Section>
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <FadeIn>
              <Card>
                <ContactForm />
              </Card>
            </FadeIn>
          </div>

          <div className="space-y-6 lg:col-span-2">
            <FadeIn delay={0.1}>
              <Card>
                <h3 className="font-bold text-forest">{t("phone")}</h3>
                <a
                  href={siteConfig.phoneHref}
                  className="mt-2 block text-lg text-forest-light hover:text-forest"
                >
                  {siteConfig.phone}
                </a>
              </Card>
            </FadeIn>

            <FadeIn delay={0.2}>
              <Card>
                <h3 className="font-bold text-forest">{t("social")}</h3>
                <a
                  href={siteConfig.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 text-forest-light hover:text-forest"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Facebook
                </a>
              </Card>
            </FadeIn>
          </div>
        </div>
      </Section>
    </>
  );
}
