"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { href: "/", key: "home" },
  { href: "/programs", key: "programs" },
  { href: "/schedules", key: "schedules" },
  { href: "/news", key: "news" },
  { href: "/contact", key: "contact" },
] as const;

const aboutLinks = [
  { href: "/about", key: "overview" },
  { href: "/about/who-we-are", key: "whoWeAre" },
  { href: "/about/beliefs", key: "beliefs" },
  { href: "/about/staff", key: "staff" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const tAbout = useTranslations("nav.aboutMenu");
  const tCommon = useTranslations("common");
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-forest/10 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center">
          <span className="sm:hidden">
            <Logo variant="icon" />
          </span>
          <span className="hidden sm:block">
            <Logo variant="full" />
          </span>
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          <Link
            href="/"
            className="rounded-full px-4 py-2 text-sm font-medium text-forest transition-colors hover:bg-forest/10"
          >
            {t("home")}
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <button
              className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-forest transition-colors hover:bg-forest/10"
              aria-expanded={aboutOpen}
            >
              {t("about")}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {aboutOpen && (
              <div className="absolute left-0 top-full pt-1">
                <div className="min-w-48 rounded-xl border border-forest/10 bg-white py-2 shadow-lg">
                  {aboutLinks.map((link) => (
                    <Link
                      key={link.key}
                      href={link.href}
                      className="block px-4 py-2.5 text-sm text-forest hover:bg-forest/5"
                    >
                      {tAbout(link.key)}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {navLinks.slice(1).map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-forest transition-colors hover:bg-forest/10"
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <Button href="/donate" variant="primary" className="!px-5 !py-2 !text-sm">
            {tCommon("donateNow")}
          </Button>
        </div>

        <button
          className="rounded-lg p-2 text-forest lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? t("closeMenu") : t("openMenu")}
        >
          {open ? (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {open && (
        <div className="border-t border-forest/10 bg-cream px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            <Link href="/" onClick={() => setOpen(false)} className="rounded-lg px-4 py-3 text-forest hover:bg-forest/10">
              {t("home")}
            </Link>
            <p className="px-4 pt-2 text-xs font-semibold uppercase tracking-wide text-warm-gray">
              {t("about")}
            </p>
            {aboutLinks.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-6 py-2.5 text-sm text-forest hover:bg-forest/10"
              >
                {tAbout(link.key)}
              </Link>
            ))}
            {navLinks.slice(1).map((link) => (
              <Link
                key={link.key}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-forest hover:bg-forest/10"
              >
                {t(link.key)}
              </Link>
            ))}
            <Link
              href="/donate"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-gold px-4 py-3 text-center font-semibold text-forest"
            >
              {tCommon("donateNow")}
            </Link>
          </nav>
          <div className="mt-4 flex justify-center">
            <LanguageSwitcher />
          </div>
        </div>
      )}
    </header>
  );
}
