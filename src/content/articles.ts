import type { CategorySlug } from "./categories";

// News articles.
// IMPORTANT: these are SAMPLE articles so the layout can be reviewed.
// Replace them with the real African Pharma Review articles before launch.
// To add an article, copy one block below, give it a new unique `slug`
// (lowercase words joined with dashes), and fill in the fields.

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: CategorySlug;
  author: string;
  date: string; // YYYY-MM-DD
  featured?: boolean;
  // Optional rubber stamp on the article, e.g. "Exclusive" or "Breaking".
  stamp?: string;
  // Optional picture in /public/images, e.g. "/images/my-photo.jpg"
  image?: string;
  // Each string is one paragraph. Start a line with "## " for a subheading.
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "sample-local-manufacturing-growth",
    title: "Sample: Local manufacturing takes centre stage across the continent",
    excerpt:
      "Placeholder story. Governments and manufacturers are investing in local production capacity to improve medicine security.",
    category: "manufacturing",
    author: "APR Editorial Team",
    date: "2026-11-28",
    featured: true,
    stamp: "Sample",
    body: [
      "This is a sample article used to show how a news story looks on the new African Pharma Review website. The real articles will replace it before launch.",
      "## Why it matters",
      "A real article would continue here with several paragraphs of reporting, quotes from industry leaders and context for readers.",
      "Paragraphs stay short and readable on a phone, and an advert slot appears part way down the page.",
    ],
  },
  {
    slug: "sample-regulatory-harmonisation",
    title: "Sample: What regulatory harmonisation means for market access",
    excerpt:
      "Placeholder story. A look at how shared review processes could shorten the time it takes for new medicines to reach patients.",
    category: "regulatory",
    author: "APR Editorial Team",
    date: "2026-11-21",
    body: [
      "This is a sample article. Replace it with real content.",
      "## Background",
      "Regulatory stories would explain the change, who it affects, and what companies need to do next.",
    ],
  },
  {
    slug: "sample-clinical-trials-in-africa",
    title: "Sample: Why more clinical trials are coming to African sites",
    excerpt:
      "Placeholder story. Sponsors are looking to African research sites for diverse patient populations and experienced investigators.",
    category: "clinical-research",
    author: "APR Editorial Team",
    date: "2026-11-14",
    body: [
      "This is a sample article. Replace it with real content.",
      "Patients looking for a trial can use kholofelo, our trial finder, to see studies recruiting near them.",
    ],
  },
  {
    slug: "sample-cold-chain-logistics",
    title: "Sample: Fixing the last mile of the cold chain",
    excerpt:
      "Placeholder story. Distributors share how they keep vaccines and biologics at the right temperature in hard-to-reach areas.",
    category: "industry",
    author: "APR Editorial Team",
    date: "2026-11-07",
    body: ["This is a sample article. Replace it with real content."],
  },
  {
    slug: "sample-community-pharmacy",
    title: "Sample: The growing role of community pharmacies in primary care",
    excerpt:
      "Placeholder story. Pharmacists are taking on screening, chronic medicine collection and health advice.",
    category: "public-health",
    author: "APR Editorial Team",
    date: "2026-10-31",
    body: ["This is a sample article. Replace it with real content."],
  },
  {
    slug: "sample-investment-outlook",
    title: "Sample: Investment outlook for African pharma in 2027",
    excerpt:
      "Placeholder story. Analysts weigh up where funding is flowing and which therapy areas are attracting attention.",
    category: "industry",
    author: "APR Editorial Team",
    date: "2026-10-24",
    body: ["This is a sample article. Replace it with real content."],
  },
];

export function getAllArticles() {
  return [...articles].sort((a, b) => b.date.localeCompare(a.date));
}

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: string) {
  return getAllArticles().filter((a) => a.category === category);
}

// Short file number shown on cards, e.g. "APR-2611-28".
export function fileNo(article: Article) {
  const [y, m, d] = article.date.split("-");
  return `APR-${y.slice(2)}${m}-${d}`;
}

export function formatDate(date: string) {
  return new Date(date + "T00:00:00Z").toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
