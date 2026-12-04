import Image from "next/image";
import Link from "next/link";
import { ads, adSizes, type AdSlotName } from "@/content/ads";

// Shows the booked advert for a slot, or an "Advertise here" box.
export function AdSlot({ slot, className = "" }: { slot: AdSlotName; className?: string }) {
  const ad = ads[slot];
  const size = adSizes[slot];

  return (
    <aside aria-label="Advertisement" className={`mx-auto w-full ${size.className} ${className}`}>
      <p className="label mb-1 text-center !text-[10px] text-slate-400">{"// "}Advertisement</p>
      {ad ? (
        <a href={ad.href} target="_blank" rel="sponsored noopener" className="relative block h-full w-full">
          <Image src={ad.image} alt={ad.alt} fill className="object-contain" sizes="728px" />
        </a>
      ) : (
        <Link
          href="/advertise"
          className="flex h-full w-full flex-col items-center justify-center rounded-md border-2 border-dashed border-slate-300 bg-slate-50 p-3 text-center text-slate-500 hover:border-brand hover:text-brand"
        >
          <span className="font-mono text-sm uppercase tracking-[0.15em]">Advertise here</span>
          <span className="text-xs">{size.label}</span>
        </Link>
      )}
    </aside>
  );
}
