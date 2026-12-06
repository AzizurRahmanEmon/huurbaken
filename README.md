# Huurbaken

A bilingual Next.js website for a fictional property buyer, built for Marstark's 24-Hour Build Challenge.

[![Live HTTPS demo](https://img.shields.io/badge/demo-live-brightgreen)](https://huurbaken-demo.vercel.app/en) · [GitHub repository](https://github.com/AzizurRahmanEmon/huurbaken)

> **Deployment freshness:** Checked on 6 December 2026. The live English homepage still shows older copy and a duplicate apartment-buildings link compared with this repository. Redeploy the current source before asking reviewers to evaluate the live site.

## Reviewer quick start — start here

In about 60 seconds:

1. Open the [English homepage](https://huurbaken-demo.vercel.app/en); use the language switch to open Dutch (`NL`) and back to English (`EN`). On narrow screens, open the menu to find the switch.
2. Follow the main CTA to the owner form, or open `/en/contact`.
3. Use fake test data: **Alex Example**, `alex@example.com`, `+31 6 1234 5678`, `Voorbeeldstraat 10, 1000 AA Amsterdam`; choose any property type and enter `1` rental unit.
4. Submit the form. If Resend is configured on the deployment, the API emails the submission to the configured recipient and redirects to `/en/thank-you`. Use only test details: this is a real email flow, not a sandbox.
5. Open a data-driven detail page such as `/en/property/mixed-use`, then resize the browser to phone width and check the menu, language switch, and form.

The form needs all required fields and a valid email address. If deployment email settings are missing or Resend rejects the request, the form displays an error instead of redirecting.

## Brief compliance checklist

| Challenge requirement                             | Where to verify                                                                                                                        |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Dutch and English, with a working language switch | `src/content/nl.ts`, `src/content/en.ts`, `src/components/layout/locale-switch.tsx`; routes use `/nl` and `/en`.                       |
| Responsive phone, tablet, and desktop layouts     | Tailwind responsive classes across `src/components/`; desktop header and mobile menu in `src/components/layout/`.                      |
| Owner lead-capture flow                           | `src/components/forms/contact-form.tsx`, `src/app/api/contact/route.ts`, and `src/app/[lang]/thank-you/page.tsx`.                      |
| Logo SVG and favicon                              | Complete wordmark in `public/huurbaken-logo.svg`; App Router favicon icon at `src/app/icon.svg`.                                       |
| Brand colors and fonts                            | `src/app/globals.css`; Google fonts configured in `src/app/[lang]/layout.tsx`.                                                         |
| Live HTTPS URL                                    | [huurbaken-demo.vercel.app/en](https://huurbaken-demo.vercel.app/en) (see deployment freshness note above).                            |
| Git repository                                    | [AzizurRahmanEmon/huurbaken](https://github.com/AzizurRahmanEmon/huurbaken).                                                           |
| Original brand, copy, and design                  | Created for this challenge according to the author; repository inspection cannot independently verify originality or asset provenance. |

## Pages and user flow

All pages are localized under `/{lang}` (`en` or `nl`). The root URL redirects using the browser's preferred supported language, defaulting to English.

| Route                              | Purpose                                                                                                                        |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `/[lang]`                          | Homepage: explain the offer, show property types and tenant assurances, answer common questions, and lead to the contact form. |
| `/[lang]/about`                    | Introduce the fictional company and its team.                                                                                  |
| `/[lang]/process`                  | Explain the assessment and sale stages.                                                                                        |
| `/[lang]/what-we-buy`              | Overview of eligible property types.                                                                                           |
| `/[lang]/property/[slug]`          | Detail page for `apartment-buildings`, `mixed-use`, `single-houses`, or `portfolios`.                                          |
| `/[lang]/pricing`                  | Explain the components of an offer.                                                                                            |
| `/[lang]/tenants`                  | Explain how tenancies continue when a property is sold.                                                                        |
| `/[lang]/faq`                      | Answer owner questions and objections.                                                                                         |
| `/[lang]/contact`                  | Dedicated contact page with the owner enquiry form.                                                                            |
| `/[lang]/thank-you`                | Confirmation and next-step information after a successful enquiry; marked `noindex`.                                           |
| `/[lang]/privacy`, `/[lang]/terms` | Privacy and terms information.                                                                                                 |
| `/[lang]/[...rest]`                | Localized not-found handling for unsupported paths.                                                                            |

**Owner journey:** A visitor sees a clear CTA in the header and hero, learns about the direct-purchase process and tenant protections, can review property-specific details and FAQs, then submits a short form. Contact details and the property address are required; phone, unit count, and extra notes are optional. Repeated CTAs keep the form reachable, while process explanations and FAQs address common questions before contact.

## Brand identity

| Theme item | Color code or value | Usage |
|---|---|---|
| `--color-paper` | `#F3EEE6` | Page background and light text on dark surfaces. |
| `--color-ink` | `#1B1A17` | Main text and dark surfaces. |
| `--color-brick` | `#9A4A32` | Primary accent and actions. |
| `--color-brick-soft` | `#D98A6E` | Accent on dark surfaces. |
| `--color-brick-deep` | `#7A3A27` | Footer background and deeper accent. |
| `--color-muted` | `rgba(27, 26, 23, 0.76)` | Secondary text on light surfaces. |
| `--color-faint` | `rgba(27, 26, 23, 0.6)` | Subtle text on light surfaces. |
| `--color-line` | `rgba(27, 26, 23, 0.16)` | Light-surface dividers and borders. |
| `--color-line-strong` | `rgba(27, 26, 23, 0.32)` | Stronger light-surface dividers. |
| `--color-on-dark` | `#F3EEE6` | Main text on dark surfaces. |
| `--color-on-dark-muted` | `rgba(243, 238, 230, 0.78)` | Secondary text on dark surfaces. |
| `--color-on-dark-faint` | `rgba(243, 238, 230, 0.56)` | Subtle text on dark surfaces. |
| `--color-on-dark-line` | `rgba(243, 238, 230, 0.2)` | Dividers and borders on dark surfaces. |
| Logo | `public/huurbaken-logo.svg` | Complete icon and wordmark used in the header and footer. |
| Favicon | `src/app/icon.svg` | App Router browser icon. |
| Heading font | Fraunces | Loaded through `next/font/google` in `src/app/[lang]/layout.tsx`. |
| Body font | Inter Tight | Loaded through `next/font/google`. |

The warm neutral and dark ink palette gives property information a calm, grounded base; brick accents make actions easy to find. A serif display face adds distinction, while the sans-serif body face stays compact and readable.

## Tech stack and why

| Technology                | Use                                                                                                                  |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Next.js 16 App Router     | Localized routes, server-rendered pages, metadata, static generation, image optimization, and the contact API route. |
| React 19 + TypeScript     | Typed page/component composition and client interactions.                                                            |
| Tailwind CSS 4            | Responsive utilities and design tokens in `src/app/globals.css`.                                                     |
| Zustand                   | Small in-memory stores for the mobile menu and contact form status, errors, and address.                             |
| Zod                       | Shared client/server contact payload validation.                                                                     |
| Resend                    | Sends validated property enquiries from the server API route.                                                        |
| `next/image`, `next/font` | Image delivery and font loading through Next.js.                                                                     |
| `clsx`, `tailwind-merge`  | Conditional class composition in `src/lib/utils.ts`.                                                                 |

## Architecture

```text
src/
├── app/
│   ├── [lang]/                  # Localized pages and layouts
│   │   └── property/[slug]/     # Shared, statically generated property route
│   ├── api/contact/             # Contact submission endpoint
│   ├── icon.svg
│   └── sitemap.ts
├── components/
│   ├── forms/                   # Contact form and property-type select
│   ├── layout/                  # Header, navigation, locale switch, footer
│   ├── sections/                # Home and inner-page sections
│   └── ui/                      # Reusable presentation primitives
├── content/                     # English and Dutch dictionaries + types
├── data/                        # Property slugs/content and site details
├── lib/                         # Locale, metadata, validation, Resend helpers
├── proxy.ts                     # Locale redirects and invalid-property 404s
└── store/                       # UI and contact Zustand stores
public/
├── huurbaken-logo.svg           # Complete icon + wordmark used across the site
└── images/                      # Local image assets
```

- **Components:** Route files compose reusable sections and UI primitives. Property content is typed and keyed by locale and slug in `src/data/property-pages.ts`; the page template is `src/components/sections/inner/property-detail.tsx`.
- **Internationalization and SEO:** `src/app/[lang]` handles locale routing; `src/content/en.ts` and `src/content/nl.ts` provide dictionaries. The locale switch preserves the current path. `src/lib/metadata.ts` builds canonical URLs, language alternates (`hreflang`), and Open Graph metadata. The property route pre-renders the four valid slugs for both locales and rejects invalid slugs. `src/app/sitemap.ts` generates localized page entries.
- **State:** `useUiStore` in `src/store/ui-store.ts` controls whether the mobile menu is open. `useContactStore` in `src/store/contact-store.ts` holds form status, field errors, and an address value during the current page session. Neither store uses persistent browser storage.

**Contact flow**

```text
ContactForm
  -> shared Zod schema validates in the browser
  -> POST /api/contact
  -> API validates again, checks Resend configuration, escapes HTML
  -> Resend sends to CONTACT_TO_EMAIL
  -> 200 response -> localized /thank-you
```

Invalid payloads return `400`; missing email configuration returns `503`; a Resend error returns `502`. The application does not store enquiries in a database.

## Quality, performance, and UX decisions

- **Responsive:** Layouts use Tailwind breakpoints; navigation changes to a mobile panel on smaller screens. The form and property sections adapt across widths.
- **Accessibility:** Semantic landmarks, skip link, associated form labels, required-field errors, visible keyboard focus, descriptive image alt text, keyboard-operable property-type selection, and Escape-to-close mobile navigation are implemented.
- **SEO:** Per-page metadata includes titles, descriptions, canonical URLs, language alternates, and Open Graph fields; a sitemap is generated. The thank-you page is `noindex`. The configured site origin needs review before release (see Known limitations).
- **Performance:** App Router pages are server components by default; only interactive controls are client components. Local imagery uses `next/image`, and fonts use `next/font`.
- **Motion:** Reveal and hero transitions use CSS plus `IntersectionObserver`; the reduced-motion media query disables movement and makes reveal content visible.
- **Checks:** `npm run build` and `npm run lint` are available and passed during local development. No Lighthouse score is recorded: **TODO — run Lighthouse on the deployed, current build and add the actual results.**

## Security and privacy

- `RESEND_API_KEY` is read by the server-only helper in `src/lib/resend.ts`; it is not exposed as a `NEXT_PUBLIC_*` variable.
- The API validates submitted data with Zod and escapes values inserted into the HTML email.
- No honeypot, CAPTCHA, or rate limit was found in the contact flow.
- A privacy page exists, but the form has no consent checkbox. This implementation should not be described as GDPR-compliant without a separate legal and operational review.
- Company details, contact details, examples, and property content are fictional/test data. The form can still send submitted values to the configured email recipient. Do not enter real personal or property information on the demo.

## How I used AI

This project was built with an AI-native workflow, using several tools for different jobs:

| Tool                         | What I used it for                                                                                                                                                                                                                  |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Claude**                   | Planning and prompt design: structuring the HTML-to-Next.js conversion, the `property/[slug]` routing refactor, the scroll/hover animation spec and this README. TODO: add anything else, e.g. copywriting, brand ideas, debugging. |
| **OpenCode**                 | TODO: e.g. multi-file implementation, component conversion, running prompts against the codebase.                                                                                                                                   |
| **GitHub Copilot (VS Code)** | Inspecting the codebase, targeted route/UI/content edits, and debugging TypeScript and build errors.                                                                                                                                |

I also started with Cursor, but I used up its weekly quota, so I moved the remaining work to the tools above.

**How I worked**

- I wrote structured prompts that named the relevant files or routes, the expected behavior, hard constraints (for example, animate only `opacity` and `transform`, respect `prefers-reduced-motion`, no scroll hijacking) and acceptance checks (`npm run build` and `npm run lint` must pass).
- I asked for a plan or file list before implementation on larger changes, and built section by section to avoid broken multi-file edits.
- I treated AI output as a draft, not as authoritative. I reviewed the diffs and corrected the results against the existing code.

**How I verified**

- Production builds and linting.
- Manual browser checks of navigation, page content, the NL/EN language switch, the contact form flow, and responsive widths on phone, tablet and desktop.

**What I did not use AI for:** TODO: for example the final decisions on brand, copy and design direction, if that's true. Remove this line if it isn't.

No separate AI image-generation or automated review service was used. TODO: confirm this and edit if you used one for the logo or images.

## Run it locally

**Prerequisites:** Node.js compatible with Next.js 16 and npm. The exact Node version is not pinned in `package.json`.

```bash
npm install
cp .env.example .env.local
# Edit .env.local with valid values before testing email delivery.
npm run dev
```

In Windows PowerShell, `Copy-Item .env.example .env.local` can be used instead of `cp`.

Open [http://localhost:3000/en](http://localhost:3000/en).

| Variable               | Required for      | Description                                                                                |
| ---------------------- | ----------------- | ------------------------------------------------------------------------------------------ |
| `RESEND_API_KEY`       | Sending enquiries | Resend API key; keep server-side.                                                          |
| `CONTACT_FROM_EMAIL`   | Sending enquiries | Verified sender address/name in Resend.                                                    |
| `CONTACT_TO_EMAIL`     | Sending enquiries | Recipient for property enquiries.                                                          |
| `NEXT_PUBLIC_SITE_URL` | Metadata URLs     | Public site origin used by page metadata; for example `https://huurbaken-demo.vercel.app`. |

Run the available checks:

```bash
npm run build
npm run lint
```

There is currently no test script in `package.json`.

## Deployment

The supplied live URL uses the Vercel `vercel.app` domain and is HTTPS: [https://huurbaken-demo.vercel.app/en](https://huurbaken-demo.vercel.app/en). Set the four environment variables in the deployment project's environment settings, then redeploy. The repository does not include Vercel project settings, so the active production environment values and deployment configuration cannot be verified here.

## Known limitations and next steps

1. **Redeploy:** The live homepage is behind the checked-out source as of 6 December 2026; its copy and property links differ.
2. **Correct the site origin:** `src/data/site.ts` still sets `site.url` to `https://www.example.com`; the sitemap uses this value directly. Set the real canonical origin there and in `NEXT_PUBLIC_SITE_URL`, then verify sitemap and metadata output.
3. **Confirm the market:** The challenge context describes a German company, but the current content targets Dutch property owners and the Netherlands. Confirm the intended market and adjust copy, legal details, and locale expectations if needed.
4. **Add screenshots and measurements:** Capture the four Preview images and record real Lighthouse results.
5. **Production hardening:** Add abuse prevention (for example, rate limiting and a honeypot), review consent/privacy requirements, and consider CRM integration and end-to-end tests.
6. **Verify asset provenance:** The source/license for images in `public/images/` is not documented in the repository.

## Credits and licenses

- **Fonts:** Fraunces and Inter Tight are loaded through `next/font/google`. Verify and record their applicable font licenses if redistributing the assets outside the Next.js build.
- **Icons:** The complete logo is `public/huurbaken-logo.svg`; the favicon remains `src/app/icon.svg`. The arrow is inline SVG, and no third-party icon library is listed as a dependency.
- **Images:** Local files are in `public/images/`, but their original sources and licenses are not recorded. Add source/credit details before public reuse.
- **Libraries:** See `package.json` and `package-lock.json` for direct dependencies and versions; each package retains its own license.
- **Original work:** The brand, copy, and visual design are presented as created for this challenge and not copied from another company. This statement reflects the author's submission; independent provenance verification is outside this code review.
