import { useTranslations, useLocale } from "next-intl";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ScheduleCard } from "@/components/schedules/ScheduleCard";
import { getUpcomingSchedules } from "@/lib/schedules";
import type { Locale } from "@/i18n/routing";

export default function SchedulesPage() {
  const t = useTranslations("schedules");
  const locale = useLocale() as Locale;
  const events = getUpcomingSchedules();

  const statusLabels: Record<string, string> = {
    upcoming: t("status.upcoming"),
    recurring: t("status.recurring"),
    seasonal: t("status.seasonal"),
  };

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} />

      <Section>
        <p className="mx-auto mb-12 max-w-3xl text-center text-lg text-warm-gray">
          {t("intro")}
        </p>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {events.map((event) => (
            <ScheduleCard
              key={event.id}
              event={event}
              locale={locale}
              statusLabel={statusLabels[event.status]}
            />
          ))}
        </div>
      </Section>
    </>
  );
}
