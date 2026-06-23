import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import type { ScheduleEvent } from "@/lib/schedules";
import type { Locale } from "@/i18n/routing";

interface ScheduleCardProps {
  event: ScheduleEvent;
  locale: Locale;
  statusLabel: string;
}

export function ScheduleCard({ event, locale, statusLabel }: ScheduleCardProps) {
  const dateDisplay = event.endDate
    ? `${new Date(event.startDate).toLocaleDateString(locale, { month: "short", day: "numeric", year: "numeric" })} – ${new Date(event.endDate).toLocaleDateString(locale, { month: "short", day: "numeric", year: "numeric" })}`
    : event.time?.[locale] ||
      new Date(event.startDate).toLocaleDateString(locale, {
        month: "long",
        day: "numeric",
        year: "numeric",
      });

  return (
    <Card hover className="h-full">
      <div className="flex items-start justify-between gap-4">
        <time className="text-xs font-semibold uppercase tracking-wide text-gold">
          {dateDisplay}
        </time>
        <span className="shrink-0 rounded-full bg-forest/10 px-2.5 py-0.5 text-xs font-medium text-forest">
          {statusLabel}
        </span>
      </div>
      <h3 className="mt-3 text-lg font-bold text-forest">{event.title[locale]}</h3>
      <p className="mt-2 text-sm leading-relaxed text-warm-gray">
        {event.description[locale]}
      </p>
      <div className="mt-4 flex items-center gap-2 text-xs text-warm-gray">
        <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        {event.location[locale]}
      </div>
    </Card>
  );
}
