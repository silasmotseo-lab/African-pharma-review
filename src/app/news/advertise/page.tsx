import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Advertise" };

const placements = [
  { name: "Leaderboard banner", size: "728 x 90 px (phone: 320 x 100 px)", where: "Top of the home page, news pages and every article." },
  { name: "Sidebar box", size: "300 x 250 px", where: "Beside the news list and articles on larger screens, below them on phones." },
  { name: "In-article box", size: "300 x 250 px", where: "Inside article text, after the opening paragraphs." },
  { name: "Footer banner", size: "728 x 90 px (phone: 320 x 100 px)", where: "Bottom of the home page." },
];

export default function AdvertisePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <PageIntro eyebrow="Advertise" title={`Reach Africa's pharma industry with ${site.name}`}>
        <p>Put your brand in front of pharmaceutical professionals, decision makers and healthcare partners.</p>
      </PageIntro>
      <h2 className="mb-4 font-serif text-2xl font-bold">Ad placements</h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {placements.map((p) => (
          <li key={p.name} className="rounded-xl border border-slate-200 p-5">
            <p className="font-semibold">{p.name}</p>
            <p className="text-sm text-brand">{p.size}</p>
            <p className="mt-2 text-sm text-slate-700">{p.where}</p>
          </li>
        ))}
      </ul>
      <div className="mt-8 rounded-xl bg-brand-dark p-6 text-white sm:p-8">
        <h2 className="font-serif text-2xl font-bold">Ask for our rates</h2>
        <p className="mt-2 text-slate-200">Send us your preferred placement and dates, and we&apos;ll reply with availability and pricing.</p>
        <a href={`mailto:${site.adsEmail}?subject=Advertising%20enquiry`} className="mt-4 inline-flex min-h-11 items-center rounded-md bg-white px-5 py-2 font-semibold text-brand-dark hover:bg-slate-100">
          Email {site.adsEmail}
        </a>
      </div>
    </div>
  );
}
