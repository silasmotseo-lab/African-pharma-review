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
      <h1 className="font-serif text-3xl font-bold sm:text-4xl">How it works</h1>
      <ol className="mt-8 space-y-6">
        {steps.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-hope font-bold text-slate-900">{i + 1}</span>
            <div>
              <h2 className="text-xl font-semibold">{s.title}</h2>
              <p className="mt-1 text-slate-700">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <h2 className="mt-12 font-serif text-2xl font-bold">Common questions</h2>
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
      <Link href="/kholofelo/find-a-trial" className="mt-8 inline-flex min-h-12 items-center rounded-md bg-hope px-6 py-3 font-semibold text-slate-900 hover:brightness-95">
        Find your trial
      </Link>
    </div>
  );
}
