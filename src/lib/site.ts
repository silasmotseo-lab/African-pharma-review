// Site-wide settings. Change names, emails and menu links here.
// Anything marked TODO needs a real value from the client before launch.

export const site = {
  name: "African Pharma Review",
  shortName: "APR",
  tagline: "News, insight and analysis from Africa's pharmaceutical industry",
  // TODO: confirm the public contact email for African Pharma Review.
  email: "info@africanpharmareview.com",
  // TODO: confirm the email that handles advertising enquiries.
  adsEmail: "info@africanpharmareview.com",
  // TODO: confirm the final domain (one domain, or kholofelo.com + africanpharmareview.com).
  url: "https://africanpharmareview.com",
};

export const kholofelo = {
  name: "kholofelo",
  tagline: "Connecting patients to tomorrow's treatments today.",
  email: "info@kholofelo.com",
  // TODO: replace with kholofelo's own LinkedIn page if different.
  linkedin: "https://www.linkedin.com/company/trialmatch",
};

// Main menu. kholofelo (the trial finder) is the front page; African Pharma
// Review is the news section.
export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/find-a-trial", label: "Find a trial" },
  { href: "/news", label: "News" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Menu inside the African Pharma Review news section.
export const newsNav = [
  { href: "/news", label: "Front page" },
  { href: "/news/category/industry", label: "Industry" },
  { href: "/news/category/regulatory", label: "Regulatory" },
  { href: "/news/category/clinical-research", label: "Clinical research" },
  { href: "/news/advertise", label: "Advertise" },
];
