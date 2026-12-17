import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createMetadata, ogImageOf } from "@/lib/metadata";
import JsonLd from "@/lib/JsonLd";
import {
  AUTHOR,
  articlesServis,
  articleUrl,
  formatDateFr,
  getArticle,
  getCategory,
  relatedArticles,
} from "@/lib/articles";
import { articleFaqSchema, articleSchema, breadcrumbSchema } from "@/lib/schema";
import { typoArticle, typoFr } from "@/lib/typo";
import ArticleCharte from "@/components/charte/ArticleCharte";

export function generateStaticParams() {
  return articlesServis("fr").map((a) => ({ category: a.category, slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}): Promise<Metadata> {
  const { category, slug } = await params;
  const article = getArticle(category, slug);
  if (!article) return {};
  const url = `https://mkz-consulting.fr${articleUrl(article)}`;
  return createMetadata("fr", {
    title: article.metaTitle,
    description: article.metaDescription,
    keywords: article.keywords,
    path: articleUrl(article),
    ...(article.noindex && { robots: { index: false, follow: true } }),
    openGraph: {
      type: "article",
      locale: "fr_FR",
      url,
      siteName: "MKZ",
      title: article.metaTitle,
      description: article.metaDescription,
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
      authors: [AUTHOR.name],
      images: [{ url: ogImageOf.fr, width: 1200, height: 630, alt: article.title }],
    },
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>;
}) {
  const { category, slug } = await params;
  const article = getArticle(category, slug);
  if (!article) notFound();

  const cat = getCategory(article.category)!;
  // Version affichée (insécables) : la FAQ balisée est celle qui est affichée, au caractère près
  const affiche = typoArticle(article);
  const faqSchema = articleFaqSchema(affiche);

  return (
    <>
      <JsonLd data={articleSchema(article)} />
      {faqSchema && <JsonLd data={faqSchema} />}
      <JsonLd
        data={breadcrumbSchema([
          { name: "Accueil", url: "/" },
          { name: "Conseils", url: "/conseils/" },
          { name: cat.name, url: `/conseils/${cat.slug}/` },
          { name: article.title },
        ])}
      />
      <ArticleCharte
        article={affiche}
        categoryName={cat.name}
        categoryUrl={`/conseils/${cat.slug}/`}
        path={articleUrl(article)}
        datePublishedLabel={formatDateFr(article.datePublished)}
        dateModifiedLabel={formatDateFr(article.dateModified)}
        suites={relatedArticles(article).map((r) => ({
          title: typoFr(r.title),
          url: articleUrl(r),
          categorie: r.category,
          categoryName: getCategory(r.category)?.name ?? r.category,
        }))}
        auteur={{ ...AUTHOR, bio: typoFr(AUTHOR.bio) }}
      />
    </>
  );
}
