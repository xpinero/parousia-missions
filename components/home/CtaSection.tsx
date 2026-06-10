import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export function CtaSection() {
  const t = useTranslations("home.cta");
  const tCommon = useTranslations("common");

  return (
    <section className="bg-gradient-to-r from-gold/20 to-gold-light/20 py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <FadeIn>
          <h2 className="text-3xl font-bold text-forest md:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-4 text-lg text-warm-gray">{t("subtitle")}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/donate" variant="primary">
              {tCommon("donateNow")}
            </Button>
            <Button href="/contact" variant="secondary">
              {tCommon("contactUs")}
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
