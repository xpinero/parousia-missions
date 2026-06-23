"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const aboutLinks = [
  { href: "/about", key: "overview", exact: true },
  { href: "/about/who-we-are", key: "whoWeAre" },
  { href: "/about/beliefs", key: "beliefs" },
  { href: "/about/staff", key: "staff" },
] as const;

export function AboutNav() {
  const t = useTranslations("nav.aboutMenu");
  const pathname = usePathname();

  return (
    <nav className="border-b border-forest/10 bg-white">
      <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
        {aboutLinks.map((link) => {
          const isActive =
            "exact" in link && link.exact
              ? pathname === link.href
              : pathname === link.href || pathname.startsWith(`${link.href}/`);

          return (
            <Link
              key={link.key}
              href={link.href}
              className={`shrink-0 border-b-2 px-4 py-4 text-sm font-medium transition-colors ${
                isActive
                  ? "border-gold text-forest"
                  : "border-transparent text-warm-gray hover:border-forest/20 hover:text-forest"
              }`}
            >
              {t(link.key)}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
