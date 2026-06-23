import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { siteConfig } from "@/lib/site";

export async function Footer() {
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  const tAbout = await getTranslations("nav.aboutMenu");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-forest/10 bg-forest text-cream">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <Logo variant="icon" href="/" />
              <span className="font-serif text-xl font-bold">Parousia Mission</span>
            </div>
            <p className="mt-4 text-sm text-cream/70">{t("tagline")}</p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">{t("about")}</h3>
            <ul className="space-y-2 text-sm text-cream/70">
              <li>
                <Link href="/about/who-we-are" className="hover:text-gold transition-colors">
                  {tAbout("whoWeAre")}
                </Link>
              </li>
              <li>
                <Link href="/about/beliefs" className="hover:text-gold transition-colors">
                  {tAbout("beliefs")}
                </Link>
              </li>
              <li>
                <Link href="/about/staff" className="hover:text-gold transition-colors">
                  {tAbout("staff")}
                </Link>
              </li>
              <li>
                <Link href="/schedules" className="hover:text-gold transition-colors">
                  {tNav("schedules")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">{t("programs")}</h3>
            <ul className="space-y-2 text-sm text-cream/70">
              <li>
                <Link href="/programs/health" className="hover:text-gold transition-colors">
                  {tNav("health")}
                </Link>
              </li>
              <li>
                <Link href="/programs/training" className="hover:text-gold transition-colors">
                  {tNav("training")}
                </Link>
              </li>
              <li>
                <Link href="/programs/agriculture" className="hover:text-gold transition-colors">
                  {tNav("agriculture")}
                </Link>
              </li>
              <li>
                <Link href="/programs/media" className="hover:text-gold transition-colors">
                  {tNav("media")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">{t("connect")}</h3>
            <ul className="space-y-2 text-sm text-cream/70">
              <li>
                <a href={siteConfig.phoneHref} className="hover:text-gold transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-gold transition-colors">
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition-colors"
                >
                  Facebook
                </a>
              </li>
              <li>
                <Link href="/donate" className="hover:text-gold transition-colors">
                  {tNav("donate")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold transition-colors">
                  {tNav("contact")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 sm:flex-row">
          <p className="text-sm text-cream/50">
            &copy; {year} Parousia Mission. {t("rights")}
          </p>
          <LanguageSwitcher />
        </div>
      </div>
    </footer>
  );
}
