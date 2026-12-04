// All wording for the kholofelo pages lives here, so French and Portuguese
// can be added later by filling in `fr` and `pt` (the client's AfricaTrialUs
// site offers EN / FR / PT). Until then, every language falls back to English.

export const locales = ["en", "fr", "pt"] as const;
export type Locale = (typeof locales)[number];

const en = {
  greeting: "Dumela · Sawubona · Molo",
  heroTitle: "Find health trials in your country.",
  heroText:
    "Inspiring hope. Connecting patients to tomorrow's treatments today. Search by condition, choose where you live, and explore research that is recruiting now.",
  chips: { recruiting: "Recruiting now", free: "Free to use", noSignup: "No sign-up needed" },
  searchCta: "Search trials →",
  howCta: "How it works",
  iconsLabel: "Tap a condition to search",
  aboutEyebrow: "About kholofelo",
  aboutTitle: "Where hope meets medical discovery.",
  aboutText: [
    "Finding the right clinical trial shouldn't be hard. Kholofelo is the Sepedi word for hope, and we connect patients with trials that match their health conditions.",
    "Search easily, understand your options, and take an active role in your healthcare journey.",
  ],
  howTitle: "How it works",
  steps: [
    { title: "Search", text: "Type your condition, treatment or symptom to see what studies are available." },
    { title: "Filter", text: "Choose your province or city to focus on trials near you." },
    { title: "Check", text: "Read who each trial is looking for, and talk it through with your doctor." },
    { title: "Connect", text: "If a trial may suit you, contact the research team directly to ask if you can take part." },
  ],
  sponsorTitle: "Are you a trial sponsor or research site?",
  sponsorText: "Get in touch so we can find the best solution to your recruitment challenges.",
  sponsorLink: "Contact kholofelo",
  disclaimer:
    "kholofelo shares information about trials. It is not medical advice. Always speak to your doctor before joining a trial.",
  faqTitle: "Common questions",
  faqs: [
    { q: "What is a clinical trial?", a: "A research study that tests whether a new medicine, device or treatment is safe and works well. Every trial is reviewed by an ethics committee before it starts." },
    { q: "Do I have to pay?", a: "No. You should never pay to take part in a clinical trial." },
    { q: "Can I stop taking part?", a: "Yes. Taking part is voluntary, and you can leave a trial at any time." },
    { q: "Do I need to give kholofelo my medical details?", a: "No. You can search without an account and without telling us anything about your health." },
  ],
  findTitle: "Find a clinical trial",
  findText: "Search for trials recruiting near you in South Africa.",
  findPlaceholderCondition: "e.g. malaria, diabetes, HIV, tuberculosis",
  findPlaceholderPlace: "Town or city",
  findSearch: "Search",
  findPopular: "Popular:",
  findMap: "Map of trial sites",
  findSoonTitle: "Coming soon",
  findSoonText: "The trial search is being built. Until it's ready, email us and we'll point you in the right direction. Please don't include personal medical details in your email.",
  contactTitle: "Contact kholofelo",
  contactText: "Get in touch now so we can find the best solution to your recruitment challenges.",
  contactLinkedIn: "Follow us on LinkedIn",
  contactPatients: "Patients: please don't send us personal medical details. We can't give medical advice.",
  nav: { overview: "Overview", how: "How it works", find: "Find a trial", contact: "Contact" },
};

export type Dictionary = typeof en;

// TODO: add French and Portuguese, checked by a fluent speaker.
const dictionaries: Record<Locale, Dictionary> = { en, fr: en, pt: en };

export function getDictionary(locale: Locale = "en"): Dictionary {
  return dictionaries[locale];
}
