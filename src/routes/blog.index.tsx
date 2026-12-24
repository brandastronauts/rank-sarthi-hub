import { createFileRoute } from "@tanstack/react-router";
import { BlogHome } from "@/components/blog/BlogHome";
import { PageFrame } from "@/components/shell/PageFrame";
import { blogDataProvider } from "@/content/blog";
import type { BlogCategory } from "@/content/blog";
import { absolute } from "@/content/registry";
import { breadcrumbSchema, collectionPageSchema } from "@/lib/schema";
import { buildHead } from "@/lib/seo";

const title = "Learning & Exam Insights | Rank Sarthi";
const description = "Practical guidance, official exam updates and useful preparation insights for JEE, NEET and NDA aspirants.";

const CATEGORIES: BlogCategory[] = ["JEE", "NEET", "NDA", "Exam Updates", "Preparation Strategy", "Study Resources"];

interface BlogSearch {
  /** Omitted on page 1, so the first page has one address: /blog. */
  page?: number;
  category?: BlogCategory;
  tag?: string;
}

export const Route = createFileRoute("/blog/")({
  validateSearch: (search: Record<string, unknown>): BlogSearch => {
    const page = Number(search["page"]);
    const category = CATEGORIES.find((c) => c === search["category"]);
    const tag = typeof search["tag"] === "string" && search["tag"] ? search["tag"] : undefined;
    return {
      ...(Number.isInteger(page) && page > 1 ? { page } : {}),
      ...(category ? { category } : {}),
      ...(tag ? { tag } : {}),
    };
  },
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) => blogDataProvider.listArticles(deps),
  head: ({ loaderData, match }) => {
    const { page = 1, category, tag } = match.search;
    const pageTitle = page > 1 ? `Learning & Exam Insights, Page ${page} | Rank Sarthi` : title;
    const head = buildHead({
      url: "/blog",
      title: pageTitle,
      description,
      ogTitle: "Rank Sarthi Learning & Exam Insights",
      ogDescription: description,
      ogType: "website",
      jsonLd: [
        collectionPageSchema({
          url: "/blog",
          name: "Rank Sarthi Learning & Exam Insights",
          description,
          items: (loaderData?.items ?? []).map((article) => ({ name: article.title, url: `/blog/${article.slug}` })),
        }),
        breadcrumbSchema("/blog"),
      ],
    });
    // Category and tag lists repeat the same cards, so they stay out of the index but are still followed.
    if (category || tag) return { ...head, meta: [...head.meta, { name: "robots", content: "noindex, follow" }] };
    // Each further page lists different articles, so it is its own page rather than a copy of page 1.
    if (page > 1) return { ...head, links: [{ rel: "canonical", href: `${absolute("/blog")}?page=${page}` }] };
    return head;
  },
  component: BlogIndexPage,
});

function BlogIndexPage() {
  const { items, pagination } = Route.useLoaderData();
  const search = Route.useSearch();
  return (
    <PageFrame frame="F1" url="/blog">
      <BlogHome articles={items} pagination={pagination} activeCategory={search.category} activeTag={search.tag} />
    </PageFrame>
  );
}
