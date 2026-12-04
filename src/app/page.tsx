import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { HeroMedia } from "@/components/HeroMedia";
import { TrialPulse } from "@/components/TrialPulse";
import { ArticleCard } from "@/components/ArticleCard";
import { getAllArticles } from "@/content/articles";
import { kholofelo, site } from "@/lib/site";

export default function HomePage() {
  const all = getAllArticles();
  const lead = all.find((a) => a.featured) ?? all[0];
  const rest = all.filter((a) => a.slug !== lead.slug);
  const secondary = rest.slice(0, 2);
  const latest = rest.slice(2, 8);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <section className="relative mb-8 overflow-hidden rounded-2xl bg-brand-dark px-5 py-8 text-white sm:px-8 sm:py-10">
        {/* When a Higgsfield loop is ready: <HeroMedia video="/video/apr-hero.mp4" poster="/video/apr-hero.jpg" tint="rgba(11,46,68,0.6)" /> */}
        <HeroMedia tint="rgba(11,46,68,0.25)" />
        <div className="relative">
          <p className="label text-sky-200">Africa · Pharma · Research · Policy</p>
          <h1 className="mt-2 max-w-3xl font-serif text-3xl font-bold leading-tight sm:text-5xl">{site.tagline}.</h1>
        </div>
      </section>

      <AdSlot slot="leaderboard" className="mb-8" />

      <section aria-labelledby="top-stories" className="grid gap-8 lg:grid-cols-3">
        <h2 id="top-stories" className="sr-only">Top stories</h2>
        <div className="lg:col-span-2">
          <ArticleCard article={lead} large />
        </div>
        <div className="flex flex-col gap-8">
          {secondary.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>

      <section className="my-10 overflow-hidden rounded-xl bg-hope-light">
        <div className="grid gap-4 p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="label flex flex-wrap items-center gap-x-3 text-hope-dark">
              <span>{kholofelo.name} · clinical trial finder</span>
              <TrialPulse className="text-hope" />
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-slate-900 sm:text-3xl">Looking for a clinical trial?</h2>
            <p className="mt-2 max-w-2xl text-slate-700">{kholofelo.tagline} Search for studies that are recruiting near you in South Africa.</p>
          </div>
          <Link href="/kholofelo" className="inline-flex min-h-11 items-center justify-center rounded-md bg-hope text-white px-5 py-3 font-semibold hover:brightness-110">
            Find your trial
          </Link>
        </div>
      </section>

      <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
        <section aria-labelledby="latest">
          <div className="mb-4 flex items-baseline justify-between border-b-2 border-brand-dark pb-2">
            <h2 id="latest" className="font-serif text-2xl font-bold">Latest news</h2>
            <Link href="/news" className="text-sm font-semibold text-brand hover:underline">All news</Link>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {latest.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
        <div className="lg:pt-14">
          <div className="lg:sticky lg:top-24">
            <AdSlot slot="sidebar" />
          </div>
        </div>
      </div>

      <AdSlot slot="footer" className="mt-12" />
    </div>
  );
}
