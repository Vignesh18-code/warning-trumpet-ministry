# Warning Trumpet Ministry: church website (2026 redesign)

A one-page, bilingual (English / தமிழ்) church site built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, **Motion**, **Lenis**, **sonner**, **yet-another-react-lightbox** and **next-themes**.

> Every phone number, address, name, bank and UPI value is a **placeholder**. Replace them in `content/site.ts` before going live.

## Design summary

- **Editorial, warm and modern.** Fraunces display serif with italic red accent words ("A place to find *hope*"), Poppins body text and Noto Sans Tamil. Fluid headings use `clamp()`, with generous whitespace and soft 3xl cards.
- **One brand red (#D82318) on ink and paper.** Semantic tokens switch for a full dark mode (light, dark or system). Brand red is used for large text; a lifted red (#FF5A4E) is used for small text on dark backgrounds, so contrast stays at WCAG AA.
- **Purposeful motion.** Word-by-word headline reveal, clip-path image reveals, staggered fade-ups, hero parallax, a shared nav pill and filter chips, count-ups, magnetic CTAs, a tilting QR card, marquees and a scroll progress bar. Everything turns off with *Reduce motion*, and content is fully visible without JavaScript.
- **Built for first-time visitors.** A live "Next service in…" countdown (Asia/Kolkata), "Today" highlights in the weekly schedule, Add to Google Calendar for monthly events, one-tap directions and calls, a WhatsApp contact form, UPI deep link and copy buttons.
- **Accessible and fast.** Skip link, focus-trapped menu and lightbox, visible focus rings, 44px targets, labelled forms with linked errors, Church JSON-LD, sitemap and robots files, AVIF/WebP images with blur placeholders, and a statically prerendered page.

## Folder tree

```
app/
  layout.tsx          fonts, metadata, JSON-LD, language script, no-JS fallback
  page.tsx            section order
  globals.css         Tailwind v4 theme (@theme), dark tokens, utilities
  sitemap.ts  robots.ts  icon.png  apple-icon.png
components/
  providers/          Providers (theme, language, smooth scroll, toaster), LangProvider, SmoothScroll
  motion/             Reveal, WordReveal, ImageReveal, Magnetic, CountUp, Marquee, ScrollProgress
  ui/                 T (bilingual text), Icons, SectionHeading, CopyButton, Toggles
  sections/           Nav, Hero, About, Ministries, WeeklySchedule, VerseMarquee, Events,
                      Gallery, Branches, Offering, QrCard, Contact, ContactForm, Footer, FloatingActions
content/site.ts       ALL text, links, times and image paths (EN + Tamil)
lib/                  utils (cn, WhatsApp/UPI links), time (countdown, next dates), ui (button styles)
public/images/        photos, logo, QR
scripts/make-placeholders.mjs   regenerates placeholder images
```

## How to change content

Everything lives in **`content/site.ts`**. Each text value has both languages: `{ en: "…", ta: "…" }`. Wrap a word in `*stars*` to make it the red italic accent.

| What | Where in `site.ts` |
|---|---|
| Church name, tagline, website URL, SEO | `name`, `tagline`, `url`, `seo` |
| Phone, WhatsApp, email, Instagram, YouTube | `contact` |
| Main Sunday service time (countdown) | `mainService` |
| Hero headline, welcome text, info strip | `hero` |
| About, vision and mission, stats, pastor, leaders, 10 values | `about` |
| Weekly schedule | `ministries.weekly` (`day`: 0 = Sunday … 6 = Saturday, or `"daily"`; times are 24h `"HH:MM"`) |
| Ministry cards | `ministries.list` |
| Bible verse ribbon | `verse` |
| Monthly events | `events.list` (`nth`: 1–4 = which week; `day`: weekday) |
| Gallery photos and filters | `gallery.images` (keep `width`/`height` equal to the real file), `gallery.filters` |
| Branches, addresses, map | `branches.list` (paste a Google Maps "Embed a map" URL into `mapsEmbed` to show a live map) |
| UPI ID, bank details, giving text | `offering` |
| Contact form labels and messages | `contactSection` |
| Footer text | `footer` |
| Button and label text (Plan a Visit, Copy…) | `ui` |

**Photos:** replace a file in `public/images/` with the same name and the same aspect ratio. For the gallery, update `width` and `height` too.

## Run locally

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000. Production check:

```bash
npm run build && npm start
```

Regenerate placeholder images (only creates missing files):

```bash
npm run images
```

## Live site (GitHub Pages)

https://vignesh18-code.github.io/warning-trumpet-ministry/

Every push to `main` rebuilds and publishes the site automatically (`.github/workflows/deploy-pages.yml`). The workflow runs a static export (`GITHUB_PAGES=true npm run build` → `out/`) under the repository path; local development and Vercel are unaffected. In the repository's **Settings → Pages**, the source must stay **GitHub Actions** (not "Deploy from a branch", which would show this README instead of the site).

## Deploy elsewhere (Vercel)

Vercel: push the project to a Git repository, import it at vercel.com, keep the defaults (framework: Next.js) and deploy. Or with the CLI:

```bash
npx vercel --prod
```

If you move to your own domain, update `url` in `content/site.ts` (it is used by the sitemap, robots, Open Graph and JSON-LD).

## Images to supply

| File | Size (px) | Used for |
|---|---|---|
| `hero.jpg` | 2400 × 1600 | Hero background (dark gradient is applied on top) |
| `pastor.jpg` | 1000 × 1250 | Senior pastor feature |
| `leader-1.jpg` … `leader-6.jpg` | 600 × 800 | Leaders row |
| `ministry-bible-study.jpg`, `ministry-youth.jpg`, `ministry-kids.jpg`, `ministry-choir.jpg`, `ministry-outreach.jpg`, `ministry-couples.jpg` | 1200 × 750 | Ministry bento cards |
| `event-communion.jpg`, `event-youth.jpg`, `event-couples.jpg` | 1200 × 750 | Event cards |
| `g1.jpg`, `g6.jpg`, `g9.jpg` | 1200 × 1500 | Gallery (portrait) |
| `g4.jpg` | 1200 × 1600 | Gallery (tall) |
| `g3.jpg`, `g8.jpg` | 1200 × 1200 | Gallery (square) |
| `g2.jpg`, `g5.jpg`, `g10.jpg` | 1200 × 800 | Gallery (landscape) |
| `g7.jpg` | 1200 × 900 | Gallery (landscape) |
| `logo.png` | 320 × 320 | Nav, footer, JSON-LD |
| `upi-qr.png` | 600 × 600 | Giving QR (export from your bank or UPI app) |
| `og.jpg` | 1200 × 630 | Social share preview |

Use JPGs under ~400 KB; Next.js serves AVIF/WebP automatically.
