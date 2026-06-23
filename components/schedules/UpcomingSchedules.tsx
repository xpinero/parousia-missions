import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getUpcomingSchedules } from "@/lib/schedules";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ScheduleCard } from "./ScheduleCard";
import type { Locale } from "@/i18n/routing";

export function UpcomingSchedules() {
  const t = useTranslations("schedules");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;
  const events = getUpcomingSchedules(3);

  const statusLabels: Record<string, string> = {
    upcoming: t("status.upcoming"),
    recurring: t("status.recurring"),
    seasonal: t("status.seasonal"),
  };

  return (
    <Section className="bg-white">
      <SectionHeader title={t("homeTitle")} subtitle={t("homeSubtitle")} />
      <div className="grid gap-6 md:grid-cols-3">
        {events.map((event, i) => (
          <ScheduleCard
            key={event.id}
            event={event}
            locale={locale}
            statusLabel={statusLabels[event.status]}
          />
        ))}
      </div>
      <div className="mt-10 text-center">
        <Button href="/schedules" variant="outline">
          {tCommon("viewAllSchedules")}
        </Button>
      </div>
    </Section>
  );
}
