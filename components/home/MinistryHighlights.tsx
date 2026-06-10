import { type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ministries } from "@/lib/programs";
import { Section, SectionHeader } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";

const ministryIcons: Record<string, ReactNode> = {
  heart: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  book: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  leaf: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  radio: (
    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.414 1.414m2.828-9.9a9 9 0 0112.728 0" />
    </svg>
  ),
};

export function MinistryHighlights() {
  const t = useTranslations("home.ministries");
  const tPrograms = useTranslations("programs");
  const tCommon = useTranslations("common");

  return (
    <Section className="bg-white">
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />
      <div className="grid gap-6 md:grid-cols-2">
        {ministries.map((ministry, i) => (
          <FadeIn key={ministry.key} delay={i * 0.1}>
            <Link href={ministry.href} className="group block">
              <div
                className={`overflow-hidden rounded-2xl bg-gradient-to-br ${ministry.color} p-8 text-white transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-xl`}
              >
                <div className="mb-4 opacity-90">{ministryIcons[ministry.icon]}</div>
                <h3 className="text-2xl font-bold">
                  {tPrograms(`${ministry.key}.title`)}
                </h3>
                <p className="mt-2 text-white/80">
                  {tPrograms(`${ministry.key}.subtitle`)}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-light">
                  {tCommon("learnMore")}
                  <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
