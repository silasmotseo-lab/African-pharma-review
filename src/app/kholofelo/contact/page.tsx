import type { Metadata } from "next";
import { getDictionary } from "@/i18n/kholofelo";
import { kholofelo } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function KholofeloContactPage() {
  const t = getDictionary("en");
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-serif text-3xl font-bold sm:text-4xl">{t.contactTitle}</h1>
      <p className="mt-3 text-lg text-slate-700">{t.contactText}</p>
      <a href={`mailto:${kholofelo.email}`} className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-hope px-6 py-3 font-semibold text-white hover:brightness-110">
        {kholofelo.email}
      </a>
      <p className="mt-4">
        <a href={kholofelo.linkedin} className="font-semibold text-hope-dark hover:underline" target="_blank" rel="noopener">
          {t.contactLinkedIn}
        </a>
      </p>
      <p className="mt-8 text-sm text-slate-500">{t.contactPatients}</p>
    </div>
  );
}
