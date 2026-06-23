import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import type { StaffMember } from "@/lib/staff";
import type { Locale } from "@/i18n/routing";

interface StaffCardProps {
  member: StaffMember;
  locale: Locale;
  index: number;
}

export function StaffCard({ member, locale, index }: StaffCardProps) {
  return (
    <FadeIn delay={index * 0.08}>
      <Card hover className="h-full text-center">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-forest to-forest-light text-2xl font-bold text-cream">
          {member.name.charAt(0)}
        </div>
        <h3 className="text-lg font-bold text-forest">{member.name}</h3>
        <p className="mt-1 text-sm font-medium text-gold">{member.role[locale]}</p>
        <p className="mt-3 text-sm leading-relaxed text-warm-gray">{member.bio[locale]}</p>
      </Card>
    </FadeIn>
  );
}
