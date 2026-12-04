import Link from "next/link";
import { HeroMedia } from "@/components/HeroMedia";
import { TrialPulse } from "@/components/TrialPulse";
import { ConditionIcons } from "@/components/kholofelo/ConditionIcons";
import { getDictionary } from "@/i18n/kholofelo";
import { formatDate, getAllArticles } from "@/content/articles";
import { getCategory } from "@/content/categories";
import { site } from "@/lib/site";

export default function KholofeloHome() {
  const t = getDictionary("en");
  const headlines = getAllArticles().slice(0, 3);
  return (
    <>
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-hope-dark text-white">
          {/* When a Higgsfield loop is ready: <HeroMedia video="/video/kholofelo-hero.mp4" poster="/video/kholofelo-hero.jpg" /> */}
          <HeroMedia tint="rgba(35,74,59,0.35)" />
          <div className="relative grid gap-10 px-5 py-12 sm:px-10 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <p className="label text-amber-200">{t.greeting}</p>
              <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold leading-tight sm:text-6xl">{t.heroTitle}</h1>
              <p className="mt-4 max-w-2xl text-lg text-white/85 sm:text-xl">{t.heroText}</p>
              <ul className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
                <li className="rounded-full border border-white/30 px-4 py-2">
                  <TrialPulse className="text-amber-200" />
                </li>
                <li className="rounded-full border border-white/30 px-4 py-2">{t.chips.free}</li>
                <li className="rounded-full border border-white/30 px-4 py-2">{t.chips.noSignup}</li>
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/find-a-trial" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-hope px-6 py-3 text-lg font-semibold text-white hover:brightness-110">
                  {t.searchCta}
                </Link>
                <Link href="/how-it-works" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/40 px-6 py-3 text-lg font-semibold text-white hover:bg-white/10">
                  {t.howCta}
                </Link>
              </div>
            </div>
            <div className="rounded-2xl border border-white/15 bg-black/15 p-4 backdrop-blur-[2px] sm:p-6">
              <ConditionIcons label={t.iconsLabel} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="label text-hope">{t.aboutEyebrow}</p>
            <h2 className="mt-1 font-serif text-3xl font-bold">{t.aboutTitle}</h2>
          </div>
          <div className="space-y-3 text-slate-700">
            {t.aboutText.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-hope-light">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-serif text-3xl font-bold">{t.howTitle}</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="label text-hope">Step 0{i + 1}</span>
                <p className="mt-2 text-lg font-semibold">{s.title}</p>
                <p className="mt-1 text-sm text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="apr-news" className="mx-auto max-w-6xl px-4 pt-12">
        <div className="overflow-hidden rounded-2xl bg-brand-dark text-white">
          <div className="flex flex-wrap items-end justify-between gap-4 px-5 pt-6 sm:px-8 sm:pt-8">
            <div>
              <p className="label text-sky-200">{t.newsEyebrow}</p>
              <h2 id="apr-news" className="mt-1 font-serif text-2xl font-bold sm:text-3xl">{site.name}</h2>
              <p className="mt-1 max-w-xl text-white/80">{site.tagline}.</p>
            </div>
            <Link href="/news" className="inline-flex min-h-11 items-center rounded-xl border border-white/40 px-5 py-2 font-semibold hover:bg-white/10">
              {t.newsCta}
            </Link>
          </div>
          <ul className="mt-6 grid divide-y divide-white/10 border-t border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {headlines.map((a) => (
              <li key={a.slug}>
                <Link href={`/news/${a.slug}`} className="block h-full p-5 hover:bg-white/5 sm:p-6">
                  <span className="label text-sky-200">{getCategory(a.category)?.label} · {formatDate(a.date)}</span>
                  <span className="mt-2 block font-serif text-lg font-bold leading-snug">{a.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-xl border border-slate-200 p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold">{t.sponsorTitle}</h2>
          <p className="mt-2 text-slate-700">{t.sponsorText}</p>
          <Link href="/contact" className="mt-4 inline-block font-semibold text-hope-dark hover:underline">{t.sponsorLink}</Link>
        </div>
        <p className="mt-6 text-sm text-slate-500">{t.disclaimer}</p>
      </section>
    </>
  );
}
