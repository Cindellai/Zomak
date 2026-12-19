# Zomak Medical Website

Unified multi-location medical website for ZOMAK Medical.

## Stack

- Next.js App Router + React
- Tailwind CSS
- Sanity CMS embedded at `/studio`
- Vercel hosting
- Sanity image pipeline

## Local Setup

1. Copy `.env.example` to `.env.local`.
2. Add `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, and `REVALIDATION_SECRET`.
3. Install dependencies with `npm install`.
4. Run `npm run dev`.
5. Visit `http://localhost:3000` for the site and `http://localhost:3000/studio` for Sanity Studio.

Development writes to `.next-dev`. Production builds and previews use `.next`.

## Project Shape

- `app/` contains public routes, Sanity Studio, and API routes.
- `schemas/` contains Sanity CMS document schemas.
- `components/` contains reusable presentation components.
- `data/` contains temporary mock data used before CMS content is populated.
- `lib/` contains helpers for fetching CMS content and metadata.

## Editing Website Content

Open `/studio` and sign in with an invited Sanity account.

- **Homepage & Site Settings** controls editable section copy, global contact details, and default metadata. The homepage hero, walk-in photo and walk-in link are set in the website code.
- **Clinic Locations** controls each clinic’s name, summary, address, contact details, hero image, clinic statement, services, walk-in status, and estimated wait. The Centre Street, Griffin Road and Northmount pages use the tour photos in `data/site.ts`.
- **Services**, **Providers**, **Testimonials**, and **Articles** contain their corresponding reusable website content.

Publish a document after editing. CMS-connected pages refresh published content within approximately 60 seconds. Empty CMS fields safely fall back to the website’s existing content while the initial migration is completed.

To enable live wait times, set `NEXT_PUBLIC_LIVE_WAIT_TIMES_ENABLED=true` and add a read-only Sanity token as `SANITY_API_READ_TOKEN` in the website's server environment, then redeploy. The token is required for Studio’s dotted walk-in status document IDs. In **Walk-in Status Updates**, link the status to a published clinic with the same slug as its website page, then publish the status. The clinic page polls about every 30 seconds.

## Production search setup

Preview and staging deployments are intentionally excluded from search engines. For the final production deployment only:

1. Set `NEXT_PUBLIC_SITE_URL` to the final public HTTPS origin, without a trailing slash (for example, `https://www.your-final-domain.ca`).
2. Set `NEXT_PUBLIC_ALLOW_INDEXING=true` in the production environment only. Leave it `false` for local, preview and staging environments.
3. Redeploy so canonical URLs, `robots.txt`, `sitemap.xml`, social URLs and structured-data URLs are generated from the final domain.
4. Verify `https://your-domain/robots.txt` allows crawling and references `https://your-domain/sitemap.xml`.
5. Verify a representative homepage, location, physician, service and article in Google Rich Results Test and Schema Markup Validator.
6. Add and verify the final domain property in Google Search Console and Bing Webmaster Tools, then submit `/sitemap.xml` in each service.
7. Follow the [redirect map and rollout instructions](redirects/README.md). Check the Zomak redirects on preview and resolve outstanding review items before launch.
8. Set `NEXT_PUBLIC_GTM_ID` to the approved Google Tag Manager container ID in the production environment. The app loads GTM only when `NEXT_PUBLIC_SITE_URL` is `https://zomakmedicalclinic.com`; local and preview deployments do not load it. Connect GTM to the existing `dataLayer` events: `call_click`, `directions_click`, `registration_start`, `booking_start` and `referral_action`.

Do not enable indexing until the final domain, clinic details, redirects and approved public content have been checked.
