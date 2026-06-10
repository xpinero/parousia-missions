import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getNewsPosts } from "@/lib/news";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import type { Locale } from "@/i18n/routing";

export default function NewsPage() {
  const t = useTranslations("news");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;
  const posts = getNewsPosts(locale);

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} />

      <Section>
        {posts.length === 0 ? (
          <p className="text-center text-warm-gray">{t("empty")}</p>
        ) : (
          <div className="mx-auto grid max-w-4xl gap-8">
            {posts.map((post, i) => (
              <FadeIn key={post.slug} delay={i * 0.05}>
                <Link href={`/news/${post.slug}`}>
                  <Card hover>
                    <time className="text-xs font-medium text-warm-gray">
                      {new Date(post.date).toLocaleDateString(locale, {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                    <h2 className="mt-2 text-xl font-bold text-forest">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-warm-gray">{post.excerpt}</p>
                    <span className="mt-4 inline-block text-sm font-semibold text-forest-light">
                      {tCommon("readMore")} →
                    </span>
                  </Card>
                </Link>
              </FadeIn>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
