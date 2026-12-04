import Link from "next/link";
import { steps } from "@/content/howItWorks";
import { kholofelo } from "@/lib/site";

export default function KholofeloHome() {
  return (
    <>
      <section className="bg-gradient-to-b from-hope-light to-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-20">
          <p className="font-serif text-xl text-hope-dark sm:text-2xl">Dumela · Sawubona · Molo</p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
            Inspiring hope.
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-700 sm:text-xl">{kholofelo.tagline}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/kholofelo/find-a-trial" className="inline-flex min-h-12 items-center justify-center rounded-md bg-hope px-6 py-3 text-lg font-semibold text-slate-900 hover:brightness-95">
              Find your trial
            </Link>
            <Link href="/kholofelo/how-it-works" className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-300 bg-white px-6 py-3 text-lg font-semibold text-slate-800 hover:border-hope">
              How it works
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-hope-dark">About {kholofelo.name}</p>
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

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-serif text-3xl font-bold">How it works</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-xl bg-white p-5 shadow-sm">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-hope font-bold text-slate-900">{i + 1}</span>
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
