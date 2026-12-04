import type { Metadata } from "next";
import Link from "next/link";
import { steps } from "@/content/howItWorks";

export const metadata: Metadata = { title: "How it works" };

const faqs = [
  { q: "What is a clinical trial?", a: "A research study that tests whether a new medicine, device or treatment is safe and works well. Every trial is reviewed by an ethics committee before it starts." },
  { q: "Do I have to pay?", a: "No. You should never pay to take part in a clinical trial." },
  { q: "Can I stop taking part?", a: "Yes. Taking part is voluntary, and you can leave a trial at any time." },
  { q: "Do I need to give kholofelo my medical details?", a: "No. You can search without an account and without telling us anything about your health." },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="label text-hope">{"// "}kholofelo guide</p>
      <h1 className="cursor mt-2 font-serif text-3xl font-bold sm:text-5xl">How it works</h1>
      <ol className="mt-8 space-y-6">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span className="label w-16 shrink-0 pt-1.5 text-hope">Step 0{i + 1}</span>
            <div>
              <h2 className="text-xl font-semibold">{s.title}</h2>
              <p className="mt-1 text-slate-700">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <h2 className="label mt-12 text-slate-700">{"// "}Common questions</h2>
      <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200">
        {faqs.map((f) => (
          <details key={f.q} className="group p-4">
            <summary className="cursor-pointer list-none font-semibold marker:hidden">
              <span className="mr-2 inline-block text-hope-dark transition-transform group-open:rotate-90">›</span>
              {f.q}
            </summary>
            <p className="mt-2 text-slate-700">{f.a}</p>
          </details>
        ))}
      </div>
      <Link href="/kholofelo/find-a-trial" className="mt-8 inline-flex min-h-12 items-center rounded-md bg-hope text-white px-6 py-3 font-semibold hover:brightness-110">
        Find your trial
      </Link>
    </div>
  );
}
