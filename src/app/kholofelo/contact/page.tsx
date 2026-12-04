import type { Metadata } from "next";
import { kholofelo } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function KholofeloContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-serif text-3xl font-bold sm:text-4xl">Contact {kholofelo.name}</h1>
      <p className="mt-3 text-lg text-slate-700">
        Get in touch now so we can find the best solution to your recruitment challenges.
      </p>
      <a href={`mailto:${kholofelo.email}`} className="mt-6 inline-flex min-h-12 items-center rounded-md bg-hope px-6 py-3 font-semibold text-slate-900 hover:brightness-95">
        {kholofelo.email}
      </a>
      <p className="mt-4">
        <a href={kholofelo.linkedin} className="font-semibold text-hope-dark hover:underline" target="_blank" rel="noopener">
          Follow us on LinkedIn
        </a>
      </p>
      <p className="mt-8 text-sm text-slate-500">
        Patients: please don&apos;t send us personal medical details. We can&apos;t give medical advice.
      </p>
    </div>
  );
}
