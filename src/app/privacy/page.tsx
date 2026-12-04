import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { kholofelo, site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy" };

// TODO: have this reviewed before launch (POPIA).
export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <PageIntro eyebrow="Privacy" title="Your privacy" />
      <div className="prose-article">
        <p>
          This website does not ask for, collect or store any personal health information. You can read news and search
          for clinical trials without creating an account or telling us about your health.
        </p>
        <p>
          If you email us, we use your email only to reply to you. Contact {site.email} or {kholofelo.email} with any
          privacy questions.
        </p>
        <p>
          Trial information comes from public trial registries. When you contact a trial site, you deal with that
          research team directly, under their own privacy rules.
        </p>
      </div>
    </div>
  );
}
