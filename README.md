# DevTinyTools

**Live site: <https://www.shoulin.shop>**

Free online developer tools. Every tool runs entirely in the browser — JSON is
never uploaded, and there is no backend, database or account system.

Current tools:

| Route | Page |
| --- | --- |
| `/` | Home + online JSON viewer and formatter entry point |
| `/fix-broken-json` | Diagnose and repair broken API/AI JSON |
| `/json-viewer` | JSON Viewer (free) |
| `/json-viewer-pro` | Pro license and larger-document limits |
| `/json-errors` | JSON parse error hub |
| `/hermes-audit` | Hermes Agent skill and plugin static checker |
| `/api-response-inspector` | Inspect an API or AI JSON response locally |
| `/tools` | All 15 JSON tools grouped by task |
| `/json-repair` | JSON Repair |
| `/json-formatter` | JSON Formatter & Validator |
| `/json-validator` | JSON Validator |
| `/json-minifier` | JSON Minifier |
| `/json-diff` | JSON Diff Checker |
| `/json-escape` | JSON Escape & Unescape |
| `/json-to-csv` | JSON to CSV Converter |
| `/csv-to-json` | CSV to JSON Converter |
| `/json-to-yaml` | JSON to YAML Converter |
| `/json-to-typescript` | JSON to TypeScript Generator |
| `/json-to-go` | JSON to Go Struct Generator |
| `/json-to-java` | JSON to Java POJO Generator |
| `/json-to-python` | JSON to Python Class Generator |
| `/json-to-csharp` | JSON to C# Class Generator |
| `/json-to-schema` | JSON to JSON Schema Generator |
| `/guides` | Guide index (grouped by topic) |
| `/guides/json-error-messages-explained` | Parser errors, explained |
| `/guides/why-json-numbers-lose-precision` | Number precision |
| `/guides/json-minify-vs-gzip` | Minify vs gzip / brotli |
| `/guides/json-unexpected-token-at-position-0` | Position 0 means HTML came back |
| `/guides/how-to-compare-two-json-files` | Comparing two documents |
| `/guides/json5-trailing-commas-and-comments` | JSON5 and JSONC syntax |
| `/guides/json-unexpected-end-of-json-input` | Truncation vs a missing value |
| `/guides/json-decode-error` | JSONDecodeError, message by message |
| `/guides/convert-json-to-csv` | Converting JSON to CSV |
| `/guides/generate-typescript-types-from-json` | JSON to TypeScript typing |
| `/guides/json-schema-from-a-sample` | JSON Schema from a sample |
| `/guides/convert-json-to-go-struct` | JSON to Go structs |
| `/guides/convert-json-to-java-pojo` | JSON to Java POJOs |
| `/guides/repair-llm-json-output` | Repair LLM JSON output |
| `/guides/convert-json-to-csharp-class` | JSON to C# classes |
| `/guides/json-escape-sequences` | JSON escape sequences |
| `/guides/bytes-encoding-json` | BOM and UTF-16 encoding |
| `/guides/convert-json-to-python-model` | JSON to Python (Pydantic v2 vs dataclass) |
| `/guides/convert-json-to-yaml` | JSON to YAML 1.2 typing traps |
| `/guides/convert-csv-to-json` | CSV to JSON delimiters, types and quotes |
| `/guides/inspect-api-response-safely` | Inspect an API response safely |
| `/guides/what-is-a-json-file` | Plain-language JSON file introduction |
| `/guides/no-json-object-could-be-decoded` | Fix “No JSON object could be decoded” |
| `/guides/requests-exceptions-jsondecodeerror` | Fix Requests JSONDecodeError |
| `/guides/json-parse-error` | Triage a JSON parse error by message |
| `/guides/validate-json-before-api-call` | Pre-flight check for JSON request bodies |
| `/guides/debug-broken-ai-json-response` | Repair model output mechanically |
| `/methodology` | How we measure |
| `/about` | About the site |
| `/contact` | Contact information |
| `/privacy-policy` | Privacy policy |
| `/terms` | Terms of sale |
| `/refund` | Refund policy |

## Published tutorials

These dev.to articles link back to specific tools and guides:

- [I built 15 JSON tools that never touch a server](https://dev.to/xushoulin/i-built-15-json-tools-that-never-touch-a-server-these-are-the-edge-cases-that-nearly-broke-them-587l)
- [How to tell if an online JSON formatter uploads your data](https://dev.to/xushoulin/how-to-tell-if-an-online-json-formatter-uploads-your-data-and-what-i-built-instead-3ch5)
- [Your JSON is not invalid — it is usually one of six mechanical problems](https://dev.to/xushoulin/your-json-is-not-invalid-it-is-usually-one-of-six-mechanical-problems-4fo2)
- [Stop reading JSON as a wall of text](https://dev.to/xushoulin/stop-reading-json-as-a-wall-of-text-view-validate-and-format-it-in-one-place-2l9f)
- [JSON file, JSON lint and JSON beautifier](https://dev.to/xushoulin/json-file-json-lint-json-beautifier-what-do-these-terms-actually-mean-1682)
- [No JSON object could be decoded, JSONDecodeError and parse errors](https://dev.to/xushoulin/no-json-object-could-be-decoded-jsondecodeerror-and-parse-errors-a-practical-triage-guide-m9f)
- [How to compare two JSON files without getting lost in formatting noise](https://dev.to/xushoulin/how-to-compare-two-json-files-without-getting-lost-in-formatting-noise-bc0)

## Stack

- Next.js 16 (App Router, static pages) + React 19 + TypeScript
- Tailwind CSS 4
- Vitest for unit tests
- No runtime dependencies beyond React/Next

JSON handling uses the browser's native `JSON.parse` / `JSON.stringify`. Errors
are located with the engine's own position when it reports one, and otherwise
with a small built-in scanner (`locateJsonError` in `src/lib/json-utils.ts`).

## Commands

```bash
npm install        # install dependencies
npm run dev        # dev server on http://localhost:3000
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
npm run test       # Vitest (unit tests)
npm run build      # production build
npm run indexnow   # push sitemap URLs to IndexNow (Bing, Yandex, Seznam)
npm run audit      # crawl the live sitemap and check every page head
npm run hermes:audit -- ./path/to/plugin
                   # static safety check for Hermes skills and plugins
npm run hermes:test
                   # Node tests for the Hermes audit rules
npm run check      # lint + typecheck + test + hermes:test + build
```

## Environment variables

All eight variables are optional. A Vercel deployment needs no configuration at all.

| Variable                       | Purpose                                                                 |
| ------------------------------ | ----------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`         | Overrides the canonical origin used by metadata, `robots.txt` and `sitemap.xml`. |
| `NEXT_PUBLIC_CONTACT_EMAIL`    | When set, `/contact` shows a `mailto:` link. When empty, nothing is shown. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`| GA4 web-stream id (`G-XXXXXXXXXX`). When empty, no analytics is emitted at all. |
| `NEXT_PUBLIC_AD_SLOT_TOOL_BELOW` | Numeric AdSense ad unit id below a tool. |
| `NEXT_PUBLIC_AD_SLOT_CONTENT_MIDDLE` | Numeric AdSense ad unit id between content sections. |
| `NEXT_PUBLIC_AD_SLOT_BEFORE_FOOTER` | Numeric AdSense ad unit id above the footer. |
| `NEXT_PUBLIC_PRO_CHECKOUT_URL`  | Overrides the default Lemon Squeezy Pro checkout URL. |
| `NEXT_PUBLIC_LICENSE_API_BASE` | Overrides the Lemon Squeezy license validation endpoint, mainly for tests. |

All eight are inlined at build time, so changing any of them requires a new deployment.

The canonical origin is resolved in this order:

1. `NEXT_PUBLIC_SITE_URL`, when it is a usable absolute URL.
2. `PRODUCTION_SITE_URL` in `src/lib/site.ts` — the domain the site is actually
   published on, currently `https://www.shoulin.shop`, for every non-development
   build.
3. `VERCEL_PROJECT_PRODUCTION_URL`, only if the pin above is removed. That
   variable resolves to the *shortest* production domain, so it prefers the apex
   `shoulin.shop` over `www.shoulin.shop` — which is why the domain is pinned in
   code rather than left to Vercel.
4. `http://localhost:3000` in development.

A localhost value is ignored in a production build, so a misconfigured
environment cannot publish localhost canonical URLs. `VERCEL_URL` is
deliberately not used, because it changes on every deployment.

The contact address can also be set in code instead of the dashboard: edit
`CONTACT_EMAIL_FALLBACK` in `src/lib/site.ts` and push. Values that do not look
like an email address are ignored rather than rendered into a broken `mailto:`
link, which is why a stray full-width colon or trailing space in the dashboard
field silently results in "no address published yet".

## Project structure

```
src/
  app/                     routes, metadata, robots.ts, sitemap.ts, llms.txt, icons
  components/
    tools/                 client-side tool components
    ui/                    small presentational primitives
  lib/
    json-utils.ts          parse / format / minify / analyse + error location
    json-diff.ts           structural comparison with paths and order options
    json-escape.ts         escape/unescape, strict first then lenient with notes
    examples.ts            sample documents
    site.ts                site config and URL resolution
    tools.ts               tool registry (nav, cards, sitemap)
    guides.ts              guide registry (nav, cards, sitemap)
    json-references.ts     measured parser messages, round-trip cases, sizes
    python-decode.ts       JSONDecodeError text measured across four CPython releases
    ads.ts                 AdSense loader + ads.txt configuration
    analytics.ts           GA4 tag, Consent Mode defaults and id validation
    clipboard.ts           clipboard helper with fallback
    download.ts            blob download + safe filenames
scripts/
  audit.mjs             live sitemap and metadata audit
  hermes-audit.mjs      Hermes skill/plugin static safety CLI
  lib/hermes-audit.mjs  audit rules and finding formatters
public/
  google5bbee8250864d585.html
                           Google Search Console HTML-file verification token.
                           The file name and its single line of content must
                           stay byte-identical, or verification fails.
  8a604617d70cdd0e7ceeb0ad5ac617f8.txt
                           IndexNow key. The file name is the key and its
                           contents must be the same key — IndexNow fetches it
                           to prove domain control. See "Discovery" below.
extensions/
  json-viewer/               unpacked Manifest V3 Chrome extension; local popup
                             viewer with no permissions, host access or network
```

## Chrome extension

`extensions/json-viewer` is an unpacked Manifest V3 extension. It has no
permissions, reads no browsing data and makes no network requests. To load it:

1. Open `chrome://extensions`.
2. Enable Developer mode.
3. Choose **Load unpacked** and select `extensions/json-viewer`.

The popup parses JSON with the browser's own `JSON.parse`, renders a collapsible
tree from DOM nodes and can copy a formatted copy back to the clipboard. It is
an MVP, not a published Web Store listing.

## Privacy guarantees enforced by the code

- Tool components never call `fetch`, `XMLHttpRequest` or server actions.
- Input is not written to the URL, `localStorage`, `sessionStorage` or cookies.
- Nothing is logged to the console.
- Downloads use fixed, sanitised filenames — never the document content.

## Discovery

Structured data is emitted by the component that owns the visible thing, never
by the page, so markup cannot describe a trail the user cannot see:

| Markup | Emitted by | Appears on |
| --- | --- | --- |
| `BreadcrumbList` | `components/breadcrumbs.tsx` | every page with a trail |
| `FAQPage` | `components/faq-section.tsx` | pages with an FAQ block |
| `Article` | `components/guide-shell.tsx` | each guide |
| `WebApplication` | the tool pages | each tool |
| `CollectionPage` + `ItemList` | the guides index | `/guides` |
| `Organization` + `WebSite` | the homepage | `/` only |

`Organization` and `WebSite` share `@id` values under `#organization` and
`#website`, so the `WebSite.publisher` reference resolves instead of creating a
second anonymous organisation.

IndexNow is used for instant re-crawls on Bing, Yandex, Naver and Seznam.
Google does not participate and has no push API — it discovers pages through the
sitemap and internal links.

```bash
npm run indexnow                    # every URL in the live sitemap
npm run indexnow -- /json-diff      # one path
npm run indexnow -- --dry-run       # print the payload, send nothing
```

### Head audit

`scripts/audit.mjs` fetches every URL in the live sitemap and measures what a
search engine sees: title length after the 16-character site suffix, meta
description length, canonical, H1 and the JSON-LD blocks. It decodes HTML
entities first, because `&amp;` is five characters of markup and one character
of title — counting markup bytes reports limits no reader ever sees.

```bash
npm run audit
```

The key lives in `public/<key>.txt`: the file name is the key, its contents are
the same key, and IndexNow verifies the domain by fetching it. `indexnow.mjs`
finds the file by name, so there is nothing to configure — but exactly one such
file may exist in `public/`, and the script refuses to run otherwise.

### `/llms.txt`

`app/llms.txt/route.ts` serves a plain-text summary for language models and
answer engines, following [llmstxt.org](https://llmstxt.org). It is generated by
`lib/llms.ts` from the same tool and guide registries the pages use, so a new
page cannot be missing from it, and `lib/llms.test.ts` fails if one is.

Two deliberate choices:

- **Every link is absolute.** The file is read outside a browser, where a
  relative path means nothing.
- **It carries a `Facts` section.** Those are the sentences an assistant is
  likely to quote — browser-only processing, MIT licence, the 2^53 limit, the
  measured gzip and brotli numbers. Stating them once beats leaving a model to
  infer them from marketing copy.

`robots.txt` allows every user agent, so AI crawlers are not blocked; the only
work was giving them something better than HTML to read.

## Diffing

`src/lib/json-diff.ts` compares two parsed values and returns a flat list of
changes, not a tree. A flat list is what makes the result copyable into a ticket
and assertable in a test; the UI only renders it as rows.

Paths start at `$`, use dot notation for identifier keys and bracket notation
for anything else (`$["content-type"]`), and always use an index for arrays.

Two options change the semantics, and both are honest about it:

- `ignoreKeyOrder` (default `true`) compares objects as sets of members. Turn it
  off to surface members that are unchanged in value but serialised in a
  different order — the failure mode behind signature and ETag mismatches.
- `ignoreArrayOrder` (default `false`) matches elements by value. Because a
  matched pair is identical by construction, an edited element can never appear
  as "changed" under this mode: it becomes one removal plus one addition, which
  the row explains.

Output stops at `MAX_DIFF_ENTRIES` (500) and the result says it was truncated.

## Guides

`src/lib/guides.ts` is the registry: nav, the `/guides` index, the sitemap, the
homepage cards and the "more guides" list all read from it, so a guide cannot
exist as a page while being invisible everywhere else.

Each guide is a hand-written page under `src/app/guides/<slug>/page.tsx` — a
catch-all route would only add a lookup layer on top of six files. They share
`src/components/guide-shell.tsx`, which renders the breadcrumbs, title block,
the closing tool call-to-action, the other guides, and the `Article` structured
data. A guide therefore cannot ship without its JSON-LD.

Numeric claims in a guide must come from `src/lib/json-references.ts`, which the
tool pages read as well. One measured table, two readers: the guide and the tool
page cannot drift apart.

Slugs, hrefs, description length, publishing dates and the `relatedTool` link
are all asserted in `src/lib/guides.test.ts`, along with two things that only
break in production: that every registered slug has a page file on disk (a
registry entry without one becomes a 404 in the sitemap), and that the published
slug list is unchanged — the slug is the URL, so renaming one breaks an indexed
link for good.

## Advertising

`src/lib/ads.ts` holds two independent switches.

`ADSENSE_PUBLISHER_ID` is set, so every page emits Google's AdSense loader in
the `<head>` and `/ads.txt` serves the matching record:

```
google.com, pub-XXXX, DIRECT, f08c47fec0942fa0
```

That is what AdSense needs in order to verify the domain and review it. The
loader alone displays no ad.

The three reserved positions in `src/components/ad-slot.tsx` render nothing
until an ad unit id is configured. Ids are read at build time from
`NEXT_PUBLIC_AD_SLOT_TOOL_BELOW`, `NEXT_PUBLIC_AD_SLOT_CONTENT_MIDDLE` and
`NEXT_PUBLIC_AD_SLOT_BEFORE_FOOTER` (see `.env.example`). `ADS_ENABLED` is
derived from those values: any valid numeric id activates that position, emits
the `adsbygoogle.push({})` call, and makes `ADSERVING_ENABLED` true. Change an id
in Vercel and redeploy — no code edit is needed.

While every slot id is empty the site stays in loader-only mode. That is fine
while an application is pending, but for a re-review you should configure at
least one slot so the crawler sees a real ad unit. No empty placeholder box is
ever rendered.

Both `/ads.txt` and the advertising section of the privacy policy are generated
from the same constants, so the policy switches from "no ad unit is displayed
yet" to describing live ads when a slot is activated. Setting
`ADSENSE_PUBLISHER_ID = ""` removes the script, makes `/ads.txt` answer 404, and
reverts the policy to its "no advertising code" wording.

In the AdSense dashboard, enable Google's consent management (Privacy & messaging
→ GDPR / EEA) before ads are served to visitors in the EEA, the UK or
Switzerland.

## Analytics

`src/lib/analytics.ts` is a single switch, built the same way as `ads.ts`.

While `GA_MEASUREMENT_ID_FALLBACK` is `null` and
`NEXT_PUBLIC_GA_MEASUREMENT_ID` is empty, nothing is emitted: no
`googletagmanager.com` request, no cookie, and the privacy policy keeps its
"no analytics" wording. Set either one to the id from
analytics.google.com → Admin → Data streams → the web stream ("Measurement ID",
top right) to turn it on.

What the bootstrap does, in order:

1. `Consent Mode v2` defaults, scoped to the EEA, the UK and Switzerland:
   `ad_storage`, `ad_user_data`, `ad_personalization` and `analytics_storage`
   are all `denied`.
2. A second, unscoped default that grants the same four for the rest of the
   world — the site's main audience — so no consent banner is needed outside
   those regions.
3. `gtag('config', …)` with `anonymize_ip`, `allow_google_signals: false` and
   `allow_ad_personalization_signals: false`.

Inside the consent region, analytics runs in cookieless mode: pings are sent but
no `_ga` cookie is written and no identifier is stored, until a consent tool
grants storage.

Ids are validated before use — `UA-…`, `GTM-…`, a bare hostname, a full URL or
a value with a full-width colon pasted from a chat message is rejected rather
than rendered into a script that 404s.

## Icons

`src/app/favicon.ico`, `src/app/apple-icon.png` and `src/app/icon.svg` are
generated from the same mark. To regenerate the raster versions after changing
the geometry:

```bash
node scripts/generate-icons.mjs
```

## Deploy

```bash
git init
git add .
git commit -m "feat: DevTinyTools JSON tools"
git branch -M main
git remote add origin git@github.com:<user>/<repo>.git
git push -u origin main
```

Then import the repository at <https://vercel.com/new> and deploy. No other
configuration is required: every page is static, and the canonical origin comes
from `PRODUCTION_SITE_URL` in `src/lib/site.ts`. Set `NEXT_PUBLIC_CONTACT_EMAIL`
(or `CONTACT_EMAIL_FALLBACK` in the same file) once you have a public contact
address to publish.

### Custom domain

1. Add both `shoulin.shop` and `www.shoulin.shop` to the Vercel project.
2. Set `www.shoulin.shop` as the primary domain; Vercel then 301-redirects the
   apex to it. Pick one host and stay on it — the other must redirect, never
   serve the pages itself, or the two hosts compete for the same canonical.
3. `PRODUCTION_SITE_URL` already points at `https://www.shoulin.shop`, so
   canonicals, Open Graph URLs, `robots.txt` and the sitemap follow the domain
   automatically on the next deployment.
