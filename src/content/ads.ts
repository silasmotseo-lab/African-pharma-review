// Advert slots. Each slot shows the advert set here, or an
// "Advertise here" box when no advert is booked.
//
// To place an advert: put the image in /public/ads/ (for example
// /public/ads/acme-leaderboard.jpg), then fill in the slot below:
//   leaderboard: { image: "/ads/acme-leaderboard.jpg", href: "https://acme.example", alt: "Acme Pharma" },
// To remove it again, set the slot back to null.

export type Ad = { image: string; href: string; alt: string } | null;

export type AdSlotName = "leaderboard" | "sidebar" | "inArticle" | "footer";

export const ads: Record<AdSlotName, Ad> = {
  leaderboard: null, // wide banner under the menu (728 x 90 desktop, 320 x 100 phone)
  sidebar: null, // box beside news (300 x 250)
  inArticle: null, // box inside article text (300 x 250)
  footer: null, // wide banner above the footer (728 x 90)
};

export const adSizes: Record<AdSlotName, { label: string; className: string }> = {
  leaderboard: { label: "728 x 90 (phone 320 x 100)", className: "aspect-[320/100] sm:aspect-[728/90] max-w-[728px]" },
  sidebar: { label: "300 x 250", className: "aspect-[300/250] max-w-[300px]" },
  inArticle: { label: "300 x 250", className: "aspect-[300/250] max-w-[300px]" },
  footer: { label: "728 x 90 (phone 320 x 100)", className: "aspect-[320/100] sm:aspect-[728/90] max-w-[728px]" },
};
