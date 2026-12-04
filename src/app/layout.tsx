import type { Metadata, Viewport } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { kholofelo, site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${kholofelo.name} · Find a clinical trial`, template: `%s | ${kholofelo.name}` },
  description: `${kholofelo.tagline} Search clinical trials recruiting in South Africa, plus pharma news from ${site.name}.`,
  openGraph: { siteName: kholofelo.name, type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#234a3b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
