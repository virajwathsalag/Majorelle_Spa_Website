# Majorelle Spa website

Next.js 16, Tailwind CSS 4, shadcn/ui (Radix), GSAP and Lenis. English at `/`, Arabic at `/ar`.

    npm install
    npm run dev      # work on it: http://localhost:3000
    npm run build    # make the live version
    npm start        # run the live version

## Where to change things

| What | File |
| --- | --- |
| Phone, WhatsApp, Google rating, map link | `src/content/site.ts` |
| Treatment lengths and prices | `treatmentFacts` in `src/content/site.ts` |
| English text | `src/content/en.ts` |
| Arabic text | `src/content/ar.ts` |
| Photos | `src/images/` |
| Colours and type sizes | `src/app/globals.css` |

While a price or length is `null`, the site says "Ask us for length and price".

## Before going live

1. Set `NEXT_PUBLIC_SITE_URL` to the real address (for example in `.env.production`), then build again.
2. Fill in the treatment lengths and prices.
3. Have a native speaker check `src/content/ar.ts`, then set `arabicReviewed: true` in `site.ts`.
   Until then the Arabic page works, but search engines are asked not to list it.
4. Ask the owner to confirm the answers under "First time here?".

Stock photo sources are listed in `../stock-photos/SOURCES.txt`. All room photos are the spa's own.
