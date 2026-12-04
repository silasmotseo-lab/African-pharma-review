export const categories = [
  { slug: "industry", label: "Industry", color: "from-sky-700 to-sky-900" },
  { slug: "regulatory", label: "Regulatory", color: "from-teal-600 to-teal-800" },
  { slug: "clinical-research", label: "Clinical research", color: "from-amber-600 to-amber-800" },
  { slug: "manufacturing", label: "Manufacturing", color: "from-indigo-600 to-indigo-800" },
  { slug: "public-health", label: "Public health", color: "from-emerald-600 to-emerald-800" },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
