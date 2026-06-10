import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export function Hero() {
  const t = useTranslations("home.hero");
  const tCommon = useTranslations("common");

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-forest via-forest-light to-forest">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-gold blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-gold-light blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-8 lg:py-40">
        <FadeIn>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">
            {t("tagline")}
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-cream md:text-5xl lg:text-6xl">
            {t("title")}
          </h1>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/85 md:text-xl">
            {t("subtitle")}
          </p>
        </FadeIn>
        <FadeIn delay={0.3}>
          <p className="mt-4 text-sm italic text-gold-light">{t("scripture")}</p>
        </FadeIn>
        <FadeIn delay={0.4}>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/donate" variant="primary">
              {tCommon("donateNow")}
            </Button>
            <Button href="/programs" variant="outline" className="!border-cream !text-cream hover:!bg-cream hover:!text-forest">
              {tCommon("getInvolved")}
            </Button>
            <Button href="/contact" variant="ghost" className="!text-cream hover:!bg-cream/10">
              {tCommon("contactUs")}
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
