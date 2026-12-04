import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/i18n/kholofelo";

export const metadata: Metadata = { title: "How it works" };

export default function HowItWorksPage() {
  const t = getDictionary("en");
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="font-serif text-3xl font-bold sm:text-4xl">{t.howTitle}</h1>
      <ol className="mt-8 space-y-6">
        {t.steps.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span className="label w-16 shrink-0 pt-1.5 text-hope">Step 0{i + 1}</span>
            <div>
              <h2 className="text-xl font-semibold">{s.title}</h2>
              <p className="mt-1 text-slate-700">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <h2 className="mt-12 font-serif text-2xl font-bold">{t.faqTitle}</h2>
      <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200">
        {t.faqs.map((f) => (
          <details key={f.q} className="group p-4">
            <summary className="cursor-pointer list-none font-semibold marker:hidden">
              <span className="mr-2 inline-block text-hope transition-transform group-open:rotate-90">›</span>
              {f.q}
            </summary>
            <p className="mt-2 text-slate-700">{f.a}</p>
          </details>
        ))}
      </div>
      <Link href="/kholofelo/find-a-trial" className="mt-8 inline-flex min-h-12 items-center rounded-xl bg-hope px-6 py-3 font-semibold text-white hover:brightness-110">
        {t.searchCta}
      </Link>
    </div>
  );
}
