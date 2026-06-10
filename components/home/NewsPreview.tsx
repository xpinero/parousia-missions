import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { getNewsPosts } from "@/lib/news";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import type { Locale } from "@/i18n/routing";

export function NewsPreview() {
  const t = useTranslations("home.news");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;
  const posts = getNewsPosts(locale).slice(0, 3);

  return (
    <Section>
      <SectionHeader title={t("title")} subtitle={t("subtitle")} />
      {posts.length > 0 ? (
        <>
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((post, i) => (
              <FadeIn key={post.slug} delay={i * 0.1}>
                <Link href={`/news/${post.slug}`}>
                  <Card hover className="h-full">
                    <time className="text-xs font-medium text-warm-gray">
                      {new Date(post.date).toLocaleDateString(locale, {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                    <h3 className="mt-2 text-lg font-bold text-forest">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-warm-gray line-clamp-3">
                      {post.excerpt}
                    </p>
                    <span className="mt-4 inline-block text-sm font-semibold text-forest-light">
                      {tCommon("readMore")} →
                    </span>
                  </Card>
                </Link>
              </FadeIn>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button href="/news" variant="outline">
              {tCommon("viewAllNews")}
            </Button>
          </div>
        </>
      ) : null}
    </Section>
  );
}
