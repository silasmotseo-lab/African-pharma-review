import type { Metadata } from "next";
import { TrialPulse } from "@/components/TrialPulse";
import { getDictionary } from "@/i18n/kholofelo";
import { kholofelo } from "@/lib/site";

export const metadata: Metadata = { title: "Find a trial" };

// Placeholder. Phase B replaces this page with the trial search and map
// (trials from ClinicalTrials.gov, refreshed nightly; PACTR and more countries
// are ideas for later). No health data is collected: people search by
// condition and place only. The condition icons link here with ?condition=...
export default function FindATrialPage() {
  const t = getDictionary("en");
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <TrialPulse className="label text-hope" />
      <h1 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">{t.findTitle}</h1>
      <p className="mt-3 text-lg text-slate-700">{t.findText}</p>

      <div aria-hidden="true" className="mt-8 rounded-xl border border-slate-200 p-4 opacity-60 sm:p-6">
        <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
          <div className="h-12 truncate rounded-md border border-slate-300 bg-slate-50 px-3 py-3 text-slate-400">{t.findPlaceholderCondition}</div>
          <div className="h-12 rounded-md border border-slate-300 bg-slate-50 px-3 py-3 text-slate-400">{t.findPlaceholderPlace}</div>
          <div className="h-12 rounded-md bg-hope/70 px-6 py-3 text-center font-semibold text-white">{t.findSearch}</div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="text-slate-500">{t.findPopular}</span>
          {["Malaria", "HIV/AIDS", "Tuberculosis", "Diabetes"].map((c) => (
            <span key={c} className="rounded-full bg-hope-dark/10 px-3 py-1 font-semibold text-hope-dark">{c}</span>
          ))}
        </div>
        <div className="mt-4 grid aspect-[4/3] place-items-center rounded-md bg-slate-100 text-slate-400 sm:aspect-[16/9]">{t.findMap}</div>
      </div>

      <div className="mt-6 rounded-xl bg-hope-light p-5">
        <p className="font-semibold text-hope">{t.findSoonTitle}</p>
        <p className="mt-1 text-slate-700">
          {t.findSoonText}{" "}
          <a href={`mailto:${kholofelo.email}`} className="font-semibold underline">{kholofelo.email}</a>
        </p>
      </div>
    </div>
  );
}
