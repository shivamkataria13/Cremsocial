# Changelog

All notable changes to the Cremsocial site. Newest first.

Dates are the day the change was made. Blog entries list the post's own publish
date where it differs.

## 2026-12-03

Applied `Website Improvement Suggestion for Crem Social.docx`.

### Added

- **Hero dashboard graphic** (item 2). A marketing dashboard showing leads,
  calls, conversions, traffic and ROI sits beside the "Marketing That Actually
  Works" headline on desktop and below it on mobile. It is labelled "Sample
  dashboard for illustration", since its numbers are not a real client's. The
  intro animation reserves the same space, so the headline still lands in the
  same spot when the intro hands over to the page.
- **Live Google reviews** (items 3 and 10). The reviews section now loads the
  overall Google rating, the review count and the latest reviews (name, stars,
  date) from Cremsocial's Google Business Profile through the Places API, cached
  for a day per visitor. It has "Leave a review on Google" and "See all reviews
  on Google" buttons. It needs two Vercel environment variables:
  `VITE_GOOGLE_PLACES_API_KEY` and `VITE_GOOGLE_PLACE_ID`. Until they are set,
  the section shows only the Google buttons.

### Changed

- **SEO page rewritten for "SEO services Brampton"** (item 9). It had been
  written about Google Business Profile. All 14 sections follow the doc's plan:
  the new H1, the audit banner, the intro, the "why it matters" section, the
  stats bar without the unsourced 50+ and 2x figures, six SEO service cards, the
  4-to-12-month timeline, the "Why Choose Cremsocial" section, 8 new FAQs with
  FAQPage schema, an audit form that asks for the website URL, and the final
  CTA. The new meta title and description are applied. "Google Business
  Profile" in the services grid and in FAQ 5 links to the maps page, and "paid
  ads" links to the Ads page.
- **SEO page URL**: `/seo-service-brampton` → `/seo-services-brampton`, with a
  301 redirect from the old URL in `vercel.json`. `/seo` now redirects straight
  to the new URL. Every reference was updated: routes, nav, footer, home,
  services, blog posts and sources, sitemap (`lastmod` bumped), breadcrumb
  schema and the admin Guide.
- **Footer expanded** (item 4). It now has a company description, the
  business address (linked to Google Maps), the email and phone, a "Book a
  Free Call" button and a services column.

### Removed

- The six placeholder testimonials (items 3 and 10). The live Google feed
  replaces them.
- The animated scroll indicator at the bottom of the home hero (item 8).
- The LinkedIn and Facebook footer icons, which went to profiles that were
  never confirmed (item 11). They were also removed from the `sameAs` schema.
  Instagram stays, and it opens in a new tab.

### Waiting on the client

- Items 1, 5, 6 and 7 (real photography, the trust/featured section, the
  results-led redesign with sourced stats, and the case studies page) need
  material from Cremsocial: photos, results, credentials, client permission.
- The real LinkedIn and Facebook URLs, if those profiles exist.

## 2026-09-18

### Added

- *Top 10 Professional Social Media Marketing Agencies in Brampton*
  (`/blog/top-10-social-media-marketing-agencies-brampton`), from
  `GBP Post & Blog Post - (14th Sept 2026 - 18th Sept 2026).docx`, using the
  slug the doc suggested. 11 pictures, 10.2 MB → 596 KB as WebP.
- The doc styled every heading one level lower than the other posts (title as
  Heading 2, each agency as Heading 3), which would have rendered the agencies
  as bold text rather than sections. Raised one level so the post matches the
  other top-10 lists: one H1 and an H2 per agency.

### Fixed

- **Blog cards could show raw `[](https://…)` text.** Word leaves empty anchors
  next to real links; they were stripped from the article but not from the plain
  intro that the blog listing cards display. The 10 Sept PPC post had been
  showing one on its card since it went live. Fixed at the source and both
  posts regenerated — for the PPC post, the intro is the only line that changed.
- A "Slug Suggestion" note styled as a heading is no longer mistaken for the
  post's title, and a title styled as a smaller heading is still found.
- Contact lines whose emoji sat inside bold text (`**📍Address**`) came out with
  broken bold markers; they convert cleanly now.

## 2026-09-17

### SEO

Applied `New Meta Data Suggestion (Cremsocial).docx` across the four service
pages — new slugs, titles and descriptions.

| Page | Old URL | New URL |
| --- | --- | --- |
| SEO | `/seo` | `/seo-service-brampton` |
| Paid ads | `/ads` | `/ppc-ads-agency-brampton` |
| Social media | `/social-media` | `/social-media-marketing-agency-brampton` |
| Google Business | `/google-business` | `/google-maps-seo-brampton` |

- New meta titles and descriptions on all four, as written in the doc.
- **301 redirects** from each old URL to its new one in `vercel.json`, so the
  pages Google has already indexed, and any existing backlinks, keep their
  ranking instead of hitting a 404.
- All 122 references to the old paths updated in one pass: routes, canonicals,
  schema `url`s, the header and footer navigation, the home and services pages,
  every in-post link across the blog, the sitemap, `index.html`'s breadcrumb
  schema, the blog source docs in `blog/`, and the admin Guide's list of
  linkable pages. Blog slugs that merely start the same way — for example
  `/blog/seo-services-brampton-local-businesses` — were left alone.
- `lastmod` bumped to today for the four pages in `sitemap.xml`.
- The `/seo` page's Service schema still described Google Business Profile
  optimization, a leftover of the duplication fixed on 9 Sept. Its name and
  description now match the page's new meta.
- Brand name spelled `Cremsocial`, not `CremSocial`, in the meta title and
  description on `/ppc-ads-agency-brampton` and `/google-maps-seo-brampton` —
  the doc had the mixed-case version.

## 2026-09-11

### Added

- Two posts, published from `8 sept 2026.docx` and `10 sept 2026.docx`:
  - *10 Best Google Maps SEO Agency in Brampton for Local Businesses*
    (`/blog/best-google-maps-seo-agency-in-brampton-for-local-businesses`),
    dated 8 Sept
  - *12 Best PPC Services in Brampton: Top Agencies for Real Business Growth*
    (`/blog/best-ppc-services-in-brampton-for-real-growth`), dated 10 Sept
- Their 24 pictures were resized and converted to WebP under
  `public/blog/<slug>/` — 6.5 MB → 494 KB and 10.4 MB → 652 KB.

### Fixed

- The Google Maps post linked to `cremsocial.com/services/seo` and
  `cremsocial.com/services/google-business-profile`, neither of which is a route
  on this site — both would have 404'd. Pointed at `/seo` and `/google-business`
  in the source doc, so a re-publish keeps the fix.
- Publishing now validates every internal link against the real routes and blog
  slugs, so a guessed URL is caught before it goes live.
- Tables in a `.docx` are kept as tables. The PPC post's "what to ask" table had
  been flattened into a run of paragraphs; it is now a real `<table>`, using the
  `.blog-content table` styling the site already had.

## 2026-09-09

### SEO

- Fixed the canonical tag on `/seo`, which pointed at
  `https://www.cremsocial.com/google-business` — telling Google the page was a
  duplicate and to drop it from the index. It now points at `/seo`. Its Service
  schema `url` carried the same wrong address and was fixed with it.
- Fixed the canonical on `/shadow-operating`, which pointed at
  `https://www.cremsocial.com/shadow-ops` — a URL that does not exist. Same fix
  applied to that page's schema `url`.
- Every page's canonical now matches its own route.

## 2026-09-04

### Fixed

- Removed the "Shadow Operating" bullet from the service list in *Top 10 Trusted
  Google Ads & PPC Management Agencies in Brampton*, in both the published post
  and its source doc, so it will not come back on a re-publish.
- Hid Shadow Operating from the footer navigation. The page still works at
  `/shadow-operating`; only the link is gone. The header link was already
  commented out, so it is now unlinked from site navigation.

### SEO

- Added canonical tags to blog posts (`/blog/<slug>`) and the Services page —
  the last two pages that had none.
- Blog posts now set `og:image` to their lead image, so link previews show the
  article's picture instead of the site logo.
- `Meta` removes a stale canonical tag when a page does not define one. Because
  this is a single-page app, the previous route's tag used to stay in the head
  and label the new page with the wrong URL.

## 2026-09-03

### Added

- Two posts, published from `Cremsocial - GBP Post & Blog Post.docx` and its
  `(1)` variant:
  - *Top 10 Trusted Google Ads & PPC Management Agencies in Brampton*
    (`/blog/top-10-google-ads-ppc-agencies-brampton`)
  - *Social Media Marketing Agency for Small Businesses: What to Look For*
    (`/blog/social-media-marketing-agency-small-businesses`)
- **Images in blog posts.** Pictures are pulled out of the source `.docx`,
  resized to 1280px and converted to WebP under `public/blog/<slug>/`
  (9.0 MB → 632 KB and 1.6 MB → 68 KB). A picture above the intro becomes the
  post's lead image; the rest render inside the article, lazily loaded, with alt
  text taken from the section each one sits under.
- `image` and `introHtml` fields on `BlogPost`, plus `.blog-content img`
  styling.

### Fixed

- The lead-image pattern could match across line breaks and swallow the opening
  paragraph, taking its link with it.
- "Meta Title", "Meta Description" and "Focus Keyword" squashed onto one line
  are now separated, and the Focus Keyword note is dropped rather than published
  as a heading.
- Character-count notes writers leave on meta fields — `(Ch 154)`, `(ch -56)` —
  are stripped.
- Empty `[](url)` anchors, left behind when Word splits a link across a space,
  are removed.
- Each agency's website / location / phone gets its own line instead of running
  together.
- An FAQ answer sharing a paragraph with its bold question gets a line break.
- Links in the intro survive: the pull-quote renders `introHtml` while blog
  cards keep using the plain text.

## 2026-08-24

### Added

- *AI in Digital Marketing: What Businesses Need to Know*
  (`/blog/ai-in-digital-marketing`), from `Crem Social Blogs (5).docx`.
  Replaces the older commented-out copy of the same article.
- Numbered sub-headings 3–5 were marked as top-level headings in the doc while
  1 and 2 were sub-headings; all five now match.

## 2026-08-20

### Added

- *How SEO Services in Brampton Help Local Businesses Generate More Leads* and
  *Why Local SEO Services Are Essential for Small Business Growth*, both from
  their `.docx` sources, replacing the commented-out versions.
- `introHtml`, so a link that lives in the intro paragraph is not lost.

## 2026-08-19

### Added

- *Local Business SEO Best Practices for Higher Local Rankings* and
  *Local SEO Brampton: Tips to Rank Higher on Google Maps*.

### Fixed

- Links are taken from the `.docx` rather than guessed: a Word copy-paste drops
  hyperlinks, and two links had been pointed at the wrong pages.
- Bullet lists sitting directly under a lead-in sentence or a numbered
  sub-heading were being flattened into one paragraph.

## 2026-08-13

### Added

- *Google Ads PPC Management Brampton: Performance Max vs. Search Campaigns for
  Local Leads* (`/blog/google-ads-ppc-performance-max-vs-search`).
- `.blog-content a` styling, so links written in the admin are styled without
  needing an inline class on every anchor.

### Changed

- Contact email `hello@cremsocial.com` → `shiv@cremsocial.com` across the site
  and the Organization schema.

## 2026-08-12

### Added

- **Blog admin at `/admin`** — Firebase Auth with Google or email/password, no
  sign-up. `bismaydey001@gmail.com` and `bismaydey0011@gmail.com` are permanent
  admins; others are invited from the Admins tab, which can also create their
  login and show the password once.
- Posts are written by pasting a whole blog doc: the title, meta title, meta
  description, intro and read time are pulled out automatically. Sections,
  numbered sub-headings, FAQ questions, bullets, bold and links are recognised
  from plain text, Google-Docs markdown, or raw HTML.
- Live preview, a Guide tab explaining every field, and Firestore rules in
  `firestore.rules`.
- Blog pages read Firestore posts merged with the ones in the code, newest
  first.
- The admin area is unlinked, `noindex`, and disallowed in `robots.txt`.

---

### Notes

- Source docs live in `blog/`. The published copy is generated from them, so
  edit the doc and re-publish rather than editing the HTML by hand.
- `node --experimental-strip-types src/app/admin/format.check.ts` checks the
  doc-to-HTML conversion against the real blog docs.
