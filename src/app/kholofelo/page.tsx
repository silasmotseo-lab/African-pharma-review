import Link from "next/link";
import { steps } from "@/content/howItWorks";
import { kholofelo } from "@/lib/site";

export default function KholofeloHome() {
  return (
    <>
      <section className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="boot-in mx-auto max-w-6xl rounded-3xl bg-hope-dark px-5 py-12 text-white sm:px-10 sm:py-16">
          <p className="label text-amber-200">{"// "}Dumela · Sawubona · Molo</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold leading-tight sm:text-6xl">
            Find health trials in your country.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85 sm:text-xl">
            Inspiring hope. {kholofelo.tagline} Search by condition, choose where you live, and explore research that is
            recruiting now.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2 font-mono text-xs uppercase tracking-[0.12em]">
            <li className="flex items-center gap-2 rounded-full border border-white/30 px-4 py-2">
              <span className="pulse-dot text-amber-300" aria-hidden="true" /> Recruiting now
            </li>
            <li className="rounded-full border border-white/30 px-4 py-2">Free to use</li>
            <li className="rounded-full border border-white/30 px-4 py-2">No sign-up needed</li>
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/kholofelo/find-a-trial" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-hope px-6 py-3 text-lg font-semibold text-white hover:brightness-110">
              Search trials →
            </Link>
            <Link href="/kholofelo/how-it-works" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/40 px-6 py-3 text-lg font-semibold text-white hover:bg-white/10">
              How it works
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="label text-hope">{"// "}About {kholofelo.name}</p>
            <h2 className="mt-1 font-serif text-3xl font-bold">Where hope meets medical discovery.</h2>
          </div>
          <div className="space-y-3 text-slate-700">
            <p>
              Finding the right clinical trial shouldn&apos;t be hard. Kholofelo is the Sepedi word for hope, and we
              connect patients with trials that match their health conditions.
            </p>
            <p>Search easily, understand your options, and take an active role in your healthcare journey.</p>
          </div>
        </div>
      </section>

      <section className="bg-hope-light">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <p className="label text-hope">{"// "}Four steps</p>
          <h2 className="mt-2 font-serif text-3xl font-bold">How it works</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="label text-hope">Step 0{i + 1}</span>
                <p className="mt-3 text-lg font-semibold">{s.title}</p>
                <p className="mt-1 text-sm text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-xl border border-slate-200 p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold">Are you a trial sponsor or research site?</h2>
          <p className="mt-2 text-slate-700">Get in touch so we can find the best solution to your recruitment challenges.</p>
          <Link href="/kholofelo/contact" className="mt-4 inline-block font-semibold text-hope-dark hover:underline">Contact {kholofelo.name}</Link>
        </div>
        <p className="mt-6 text-sm text-slate-500">
          {kholofelo.name} shares information about trials. It is not medical advice. Always speak to your doctor before
          joining a trial.
        </p>
      </section>
    </>
  );
}
