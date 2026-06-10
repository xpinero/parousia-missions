"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const localeLabels: Record<string, string> = {
  en: "EN",
  am: "አማ",
};

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1 rounded-full border border-forest/20 bg-white/80 p-1">
      {routing.locales.map((loc) => (
        <button
          key={loc}
          onClick={() => router.replace(pathname, { locale: loc })}
          className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
            locale === loc
              ? "bg-forest text-cream"
              : "text-forest hover:bg-forest/10"
          }`}
          aria-label={`Switch to ${loc}`}
        >
          {localeLabels[loc]}
        </button>
      ))}
    </div>
  );
}
