# African Pharma Review + kholofelo

One website that brings together **African Pharma Review** (pharma news and adverts) and
**kholofelo** (the clinical trial finder for patients, at `/kholofelo`).

Built with Next.js, TypeScript and Tailwind CSS. Hosted on Vercel.

## Where to change things

| What | File |
| --- | --- |
| Site name, emails, menu links | `src/lib/site.ts` |
| News articles | `src/content/articles.ts` |
| News topics (categories) | `src/content/categories.ts` |
| Adverts | `src/content/ads.ts` (images go in `public/ads/`) |
| kholofelo "How it works" steps | `src/content/howItWorks.ts` |

Search the code for `TODO` to find values that still need the client's real details.

## Pages

- `/` home: top stories, kholofelo banner, latest news, ad slots
- `/news`, `/news/category/[topic]`, `/news/[article]`
- `/about`, `/contact`, `/advertise`, `/privacy`
- `/kholofelo`, `/kholofelo/how-it-works`, `/kholofelo/find-a-trial` (placeholder until Phase B), `/kholofelo/contact`

## Privacy rule

The site does **not** collect any patient health information. No accounts and no forms that ask about
health. Contact is by email only. Patient accounts (Phase C) need a POPIA legal review first.

## Running it on your computer

```bash
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` checks that everything builds before deploying.

## Deploying

Vercel builds and deploys automatically from the `main` branch once the repository is imported
into the Vercel project. Every pull request also gets its own preview link.
