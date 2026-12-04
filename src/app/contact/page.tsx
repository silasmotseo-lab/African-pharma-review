import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { kholofelo, site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

const cards = [
  { title: "News and editorial", text: "Story ideas, press releases and corrections.", email: site.email },
  { title: "Advertising", text: "Book an advert or ask for our rates.", email: site.adsEmail },
  { title: "Clinical trials", text: `Trial sponsors and research sites who want to work with ${kholofelo.name} on recruitment.`, email: kholofelo.email },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <PageIntro eyebrow="Contact" title="Get in touch">
        <p>Email the right team below and we&apos;ll get back to you.</p>
      </PageIntro>
      <div className="grid gap-6 md:grid-cols-3">
        {cards.map((c) => (
          <section key={c.title} className="flex flex-col rounded-xl border border-slate-200 p-6">
            <h2 className="font-serif text-xl font-bold">{c.title}</h2>
            <p className="mt-2 flex-1 text-slate-700">{c.text}</p>
            <a href={`mailto:${c.email}`} className="mt-4 inline-flex min-h-11 items-center justify-center rounded-md bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-dark">
              {c.email}
            </a>
          </section>
        ))}
      </div>
      <p className="mt-8 max-w-3xl text-sm text-slate-500">
        Patients: please don&apos;t email us personal medical details. We can&apos;t give medical advice. Speak to your
        doctor about whether a trial may suit you.
      </p>
    </div>
  );
}
