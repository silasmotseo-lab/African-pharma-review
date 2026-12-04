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
  url: "https://africanpharmareview.com",
};

export const kholofelo = {
  name: "kholofelo",
  tagline: "Connecting patients to tomorrow's treatments today.",
  email: "info@kholofelo.com",
  // TODO: replace with kholofelo's own LinkedIn page if different.
  linkedin: "https://www.linkedin.com/company/trialmatch",
};

export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/news", label: "News" },
  { href: "/kholofelo", label: "Find a trial" },
  { href: "/advertise", label: "Advertise" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const kholofeloNav = [
  { href: "/kholofelo", label: "Overview" },
  { href: "/kholofelo/how-it-works", label: "How it works" },
  { href: "/kholofelo/find-a-trial", label: "Find a trial" },
  { href: "/kholofelo/contact", label: "Contact" },
];
