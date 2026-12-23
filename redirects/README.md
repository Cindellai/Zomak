# Zomak redirect review

The [redirect map](redirect-map.csv) covers the public sites as checked on December 18, 2026. Only **Redirect** rows are implemented. Review rows can contain suggested destinations. The files below are ready for local or staging tests. No live host has been changed.

| Source host | Redirect | Keep | Review | Retire | Preserve | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| zomakmedicalclinic.com | 29 | 3 | 7 | 3 | 0 | 42 |
| griffinroadmedclinic.com | 19 | 0 | 8 | 0 | 0 | 27 |
| csnmc.ca | 39 | 0 | 14 | 3 | 8 | 64 |
| Total | 87 | 3 | 29 | 6 | 8 | 133 |

**Keep** means the new site already serves that path. **Review** means the content or workflow needs a decision. **Retire** suggests removal after approval. **Preserve** leaves existing behavior in place. A blank destination means no redirect is proposed.

## Decisions before launch

1. **Keep Centre Street fees accessible.** The new [IRCC page](../app/services/details/%5Bslug%5D/page.tsx) sends visitors to the old [panel physician page](https://csnmc.ca/panel-physicians/) for fees and instructions. Redirecting it now would send those visitors straight back. Move the approved information or supply a replacement link first. The [lab directory](https://csnmc.ca/designated-radiology-clinics-laboratories/) also needs a replacement.
2. **Protect booking and registration.** Leave existing appointment redirects, confirmation, account and commerce endpoints in place. The old Zomak appointment request form now redirects to the new [callback form](../app/request-appointment/page.tsx). Redirect the Centre Street new-patient form there too once the clinic confirms it receives test submissions. Keep the current hosts serving any preserved paths until dependencies are resolved.
3. **Review content gaps.** Check service coverage, article matches and the cookie notices. For discontinued content with no equivalent, confirm retirement before returning 404 or 410. Avoid sending unrelated pages to the homepage.
4. **Check country links in a browser.** All 22 visa destinations have section IDs. Dubai maps to United Arab Emirates. The current visa directory opens Angola by default. Verify that visitors can see the intended country heading and expand its details after following a deep link.

## Deploying the rules

1. Deploy [middleware.ts](../middleware.ts) and [next.config.mjs](../next.config.mjs) with the new site. The 29 permanent 308 redirects stay on the current Zomak, Vercel preview or local origin. Test both slash variants on preview. The three pre-existing service redirects remain in Next.js configuration.
2. After the new production destinations are accessible, confirm the legacy hosts support Apache 2.4, mod_rewrite and per-directory rewrite rules. Back up each existing root `.htaccess`. Merge the matching block above the WordPress block and any competing redirects, preserving all existing security and application settings. In particular, keep the booking routes in place. Never replace the entire file with a snippet.
   - [Griffin Road](griffinroadmedclinic.com/.htaccess) contains 19 permanent 301 redirects for `griffinroadmedclinic.com`.
   - [Centre Street](csnmc.ca/.htaccess) contains 39 permanent 301 redirects for `csnmc.ca`. Operator access and server support still need confirmation.
3. Check each host's `/contact-us/` target, country fragments and excluded paths. Test www aliases separately since Apache matches only the listed apex hosts. Leave `booking.csnmc.ca`, other subdomains, DNS and mail services untouched. If a host fails, restore its backup.

The new migration rules accept GET and HEAD only and discard incoming query strings. On both Apache sites, root URLs with query strings stay with WordPress to protect query-based routes such as `/?attachment_id=160`. Check campaign landing URLs before cutover. Update ad links directly to the final URLs to retain campaign parameters.

## Local verification

The local Next.js server and isolated Apache 2.4 virtual hosts passed 548 HTTP checks covering the map, slash variants, fragments in Location headers, method and host restrictions, and query handling. Production server settings and WordPress plugins may affect the result after installation.

## Coverage and checks

The [Zomak](https://zomakmedicalclinic.com/sitemap.xml), [Griffin Road](https://griffinroadmedclinic.com/sitemap.xml) and [Centre Street](https://csnmc.ca/sitemap_index.xml) indexes yielded 126 page, post and category URLs. Sampled public links added seven more, including a broken Lewisburg spelling and three appointment aliases. The separate [media inventory](media-inventory.csv) covers 95 WordPress attachments and one KML file. It is excluded from the redirect count.

All 42 distinct target paths appeared in the local sitemap generated with production settings in memory and returned HTTP 200 on localhost. All 26 distinct section targets appeared in the rendered HTML. These checks cover proposed destinations, including review suggestions. They do not test deployed redirects.

Griffin Road returned a browser check for sampled HTML pages. Its sitemap provided the inventory. The list may miss orphaned URLs, historical aliases and query-based pages. Compare it with available Search Console exports or old access logs before launch.
