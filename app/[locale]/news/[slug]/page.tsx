import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import ReactMarkdown from "react-markdown";
import { Link } from "@/i18n/navigation";
import { getNewsPost, getNewsPosts } from "@/lib/news";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import type { Locale } from "@/i18n/routing";

export async function generateStaticParams() {
  const params: { locale: string; slug: string }[] = [];

  for (const locale of ["en", "am"] as Locale[]) {
    const posts = getNewsPosts(locale);
    for (const post of posts) {
      params.push({ locale, slug: post.slug });
    }
  }

  return params;
}

export default async function NewsPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getNewsPost(locale as Locale, slug);

  if (!post) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "news" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  return (
    <>
      <div className="bg-gradient-to-br from-forest to-forest-light py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <Link
              href="/news"
              className="mb-6 inline-flex items-center gap-1 text-sm text-gold-light hover:text-gold"
            >
              ← {tCommon("backToNews")}
            </Link>
            <time className="text-sm text-cream/70">
              {t("publishedOn")}{" "}
              {new Date(post.date).toLocaleDateString(locale, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <h1 className="mt-4 text-3xl font-bold text-cream md:text-4xl">
              {post.title}
            </h1>
          </FadeIn>
        </div>
      </div>

      <Section>
        <FadeIn>
          <article className="prose prose-forest mx-auto max-w-3xl prose-headings:font-serif prose-a:text-forest-light">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </article>
        </FadeIn>
      </Section>
    </>
  );
}
