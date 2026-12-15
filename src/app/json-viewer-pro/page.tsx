import Link from "next/link";
import { ContentSection, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { LicenseDialog } from "@/components/license-dialog";
import { TrackedLink } from "@/components/tracked-link";
import { buttonClass } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { PRO_PRICE_LIFETIME, getProCheckoutUrl } from "@/lib/pro";
import { GITHUB_REPO_URL, absoluteUrl } from "@/lib/site";

const PATH = "/json-viewer-pro";

export const metadata = pageMetadata({
  title: "JSON Viewer Pro — Larger Files, One License",
  description:
    "JSON Viewer stays free. DevTinyTools Pro raises document caps to 10 MB across converters, diff and code generators, with one lifetime license.",
  path: PATH,
});

const FAQ_ITEMS = [
  {
    question: "Does Pro change the JSON Viewer?",
    answer:
      "No. The JSON Viewer is free and stays that way. Pro lifts the size caps on tools that come after viewing: CSV and JSON conversion, document diffing, schema generation and type generation.",
  },
  {
    question: "Is it a subscription?",
    answer:
      "No. It is a one-time lifetime license for the current set of Pro capabilities. There is no renewal fee and no charge to keep using the features you bought.",
  },
  {
    question: "Do I need an account?",
    answer:
      "No. Lemon Squeezy acts as merchant of record and emails your license key. The key is validated in your browser and stored locally; there is no site login and no profile.",
  },
  {
    question: "Does my JSON get uploaded to validate a license?",
    answer:
      "No. Only the license key is sent to Lemon Squeezy's license API. JSON documents are still parsed and processed in the browser tab.",
  },
  {
    question: "Can I use the same license on more than one browser?",
    answer:
      "The license follows Lemon Squeezy's activation limit. Use the activation dialog on each browser you want to unlock, and deactivate a browser when you no longer use it.",
  },
  {
    question: "Is there a refund policy?",
    answer:
      "Yes. The written policy is linked in the footer and applies to Pro licenses. It explains the refund window and the cases where a refund is not appropriate.",
  },
];

export default function JsonViewerProPage() {
  const checkoutUrl = getProCheckoutUrl();

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            DevTinyTools Pro
          </p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            JSON Viewer Pro: view free, process larger files
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-600">
            The viewer and every free tool stay free. A Pro license removes the
            small-document ceiling from the converters, diff and code generators,
            so a real payload does not have to be trimmed before you can use it.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {checkoutUrl ? (
              <TrackedLink
                href={checkoutUrl}
                external
                className={buttonClass("primary")}
                eventName="checkout_click"
                params={{ location: "hero" }}
              >
                Buy Pro — {PRO_PRICE_LIFETIME} one-time
              </TrackedLink>
            ) : (
              <span className={buttonClass("secondary", "md", "opacity-60")}>
                Checkout coming soon
              </span>
            )}
            <Link href="/json-viewer" className={buttonClass("secondary")}>
              Open free JSON Viewer
            </Link>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Sold through Lemon Squeezy as merchant of record. Tax handling and
            license delivery are managed by them.
          </p>

          <div className="mt-5 max-w-2xl">
            <LicenseDialog />
          </div>
        </section>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-10">
            <ContentSection id="includes" title="What the license unlocks">
              <ProseList
                items={[
                  "A 10,000,000-character cap for CSV and JSON conversion, document diffing, schema generation and TypeScript, Go, Java, C#, Python and JSON Schema output.",
                  "The same key works on every Pro-capable tool on the site. It is a site-wide Pro pass, not a per-tool unlock.",
                  "Batch conversion and ZIP export in the TypeScript generator for folders of .json files.",
                  "Everything still runs locally. Pro changes limits, not where your documents are processed.",
                ]}
              />
            </ContentSection>

            <ContentSection id="why" title="Why this exists">
              <p>
                A tool that stops at 1 MB is fine for a pasted example and
                frustrating for an API response, log export or configuration
                bundle. Raising the cap in the browser has a real cost: parsing
                and rendering a 10 MB document can make a low-end device work
                hard. The free limit keeps the common case fast; the Pro limit is
                there when you need the whole file.
              </p>
              <p>
                This also keeps the site independent of display advertising. No
                account, no upload and a one-time license are a simpler contract
                than tracking visitors to sell impressions.
              </p>
            </ContentSection>

            <ContentSection id="extension" title="Free Chrome extension">
              <p>
                The unpacked Chrome extension in the source repository is free.
                It parses JSON in the popup, renders a collapsible tree and never
                makes a network request. It is an alpha build: load it from
                <span> </span>
                <a
                  href={`${GITHUB_REPO_URL}/tree/main/extensions/json-viewer`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline underline-offset-2"
                >
                  the extensions folder
                </a>
                <span> </span>
                in developer mode. It is not required for Pro and does not read
                the pages you visit.
              </p>
            </ContentSection>

            <FaqSection items={FAQ_ITEMS} path={PATH} />
          </div>

          <aside className="h-fit rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-sm font-semibold text-slate-900">One license</h2>
            <p className="mt-2 text-2xl font-semibold text-slate-900">
              {PRO_PRICE_LIFETIME}
            </p>
            <p className="mt-1 text-xs text-slate-500">one-time purchase</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li>✓ Every Pro-capable tool</li>
              <li>✓ No account or profile</li>
              <li>✓ Local processing</li>
              <li>✓ License key by email</li>
            </ul>
            {checkoutUrl ? (
              <TrackedLink
                href={checkoutUrl}
                external
                className={buttonClass("primary", "md", "mt-5 w-full")}
                eventName="checkout_click"
                params={{ location: "sidebar" }}
              >
                Buy Pro
              </TrackedLink>
            ) : null}
          </aside>
        </div>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "DevTinyTools Pro",
          url: absoluteUrl(PATH),
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Any",
          description:
            "A one-time license that raises document limits across Pro-capable DevTinyTools JSON tools.",
          offers: {
            "@type": "Offer",
            price: "29",
            priceCurrency: "USD",
            url: checkoutUrl ?? absoluteUrl(PATH),
          },
        }}
      />
    </>
  );
}
