import { useTranslations, useLocale } from "next-intl";
import { PageHero } from "@/components/ui/PageHero";
import { AboutNav } from "@/components/about/AboutNav";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { StaffCard } from "@/components/staff/StaffCard";
import { staffMembers } from "@/lib/staff";
import type { Locale } from "@/i18n/routing";

export default function StaffPage() {
  const t = useTranslations("staff");
  const locale = useLocale() as Locale;

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} />
      <AboutNav />

      <Section>
        <FadeIn>
          <p className="mx-auto mb-12 max-w-3xl text-center text-lg text-warm-gray">
            {t("intro")}
          </p>
        </FadeIn>

        <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {staffMembers.map((member, i) => (
            <StaffCard key={member.id} member={member} locale={locale} index={i} />
          ))}
        </div>

        <FadeIn>
          <p className="mx-auto mt-12 max-w-2xl text-center text-sm italic text-warm-gray">
            {t("note")}
          </p>
        </FadeIn>
      </Section>
    </>
  );
}
