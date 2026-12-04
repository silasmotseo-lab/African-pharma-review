import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { kholofelo, site } from "@/lib/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <PageIntro eyebrow="About us" title={`${kholofelo.name} and ${site.name}`}>
        {/* TODO: replace with the client's own "about" wording. */}
        <p>A clinical trial finder for patients, and a news publication for Africa&apos;s pharmaceutical industry.</p>
      </PageIntro>
      <div className="grid gap-8 md:grid-cols-2">
        <section className="rounded-xl bg-hope-light p-6">
          <h2 className="font-serif text-xl font-bold">{kholofelo.name}: where hope meets medical discovery</h2>
          <p className="mt-2 text-slate-700">
            Kholofelo is the Sepedi word for hope. Finding the right clinical trial shouldn&apos;t be hard, so{" "}
            {kholofelo.name} helps patients search easily, understand their options and take an active role in their
            healthcare journey.
          </p>
          <Link href="/find-a-trial" className="mt-4 inline-block font-semibold text-hope-dark hover:underline">Explore trials near you</Link>
        </section>
        <section className="rounded-xl border border-slate-200 p-6">
          <h2 className="font-serif text-xl font-bold">The publication</h2>
          <p className="mt-2 text-slate-700">
            {site.name} reports on the people, companies and policies shaping medicines across Africa, from
            manufacturing and regulation to research and public health. We help industry partners reach that
            audience through advertising.
          </p>
          <Link href="/news" className="mt-4 inline-block font-semibold text-brand hover:underline">Read the latest news</Link>
        </section>
      </div>
    </div>
  );
}
