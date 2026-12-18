import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { RelatedTools } from "@/components/related-tools";
import { ToolPageHeader } from "@/components/tool-page-header";
import { ApiResponseInspectorTool } from "@/components/tools/api-response-inspector-tool";
import { buttonClass } from "@/components/ui/button";
import { ContentSection, ProseList } from "@/components/content-section";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

const PATH = "/api-response-inspector";

export const metadata = pageMetadata({
  title: "API Response Inspector - View JSON Locally",
  description:
    "Inspect an API or AI JSON response locally. Detect an HTML login page, see parser errors, view the structure and continue to repair or schema tools.",
  path: PATH,
});

const FAQ = [
  {
    question: "Does this page send the response to a server?",
    answer:
      "No. Parsing, error reporting, the tree view and formatting all run in the browser tab. No response body is uploaded, stored or logged.",
  },
  {
    question: "Why does my API response show as HTML?",
    answer:
      "The most common causes are a wrong endpoint, an expired session, a proxy or WAF challenge, or a single-page-app fallback returning index.html. Check the response content type and status code before parsing the body.",
  },
  {
    question: "What should I do when the JSON cannot be parsed?",
    answer:
      "Read the error and the first bytes. A fence or Python literal around model output can be repaired mechanically. A truncated response or an HTML page cannot be reconstructed from the text alone.",
  },
  {
    question: "Can this validate my request body against an API contract?",
    answer:
      "Not by itself. This page checks syntax and shows the inferred structure. Use the JSON Schema tool to infer a shape from a sample, then validate against the real contract in your application.",
  },
];

export default function ApiResponseInspectorPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <ToolPageHeader
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Tools", href: "/#tools" },
            { label: "API Response Inspector" },
          ]}
          title="API Response Inspector"
          description="Paste a response from an API or AI model. Check whether it is really JSON, see what went wrong, then move to the right tool."
        />

        <div className="mt-6">
          <ApiResponseInspectorTool />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <ContentSection id="workflow" title="A short inspection workflow">
            <ProseList
              items={[
                "Check the first bytes. If the response starts with <html or <!doctype, it is not a JSON document.",
                "Parse strictly. A parser error tells you whether the document is empty, truncated or syntactically broken.",
                "Read the structure. Top-level keys and array lengths reveal most wrong-endpoint and wrong-shape problems.",
                "Choose the next tool: repair mechanical faults, validate syntax, format for a ticket or infer a schema.",
              ]}
            />
          </ContentSection>

          <ContentSection id="privacy" title="Why local processing matters">
            <p>
              API responses often contain internal IDs, customer records or session data. This
              page deliberately has no backend: the response stays in the tab, and the only
              network requests are the normal page assets.
            </p>
            <p>
              The source is public, so the local-only claim can be checked rather than trusted.
            </p>
            <Link
              href="/guides/inspect-api-response-safely"
              className="inline-block text-blue-700 underline underline-offset-2"
            >
              Read the full inspection guide
            </Link>
          </ContentSection>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          <Link href="/json-repair" className={buttonClass("secondary")}>
            JSON Repair
          </Link>
          <Link href="/json-validator" className={buttonClass("secondary")}>
            JSON Validator
          </Link>
          <Link href="/json-viewer" className={buttonClass("secondary")}>
            JSON Viewer
          </Link>
        </div>

        <div className="mt-10 rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-semibold text-slate-900">If the response failed to parse</h2>
          <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
            These guides explain the exact parser messages behind empty bodies, HTML pages and
            Requests exceptions. Each one ends with a local triage workflow.
          </p>
          <ul className="mt-3 grid gap-2 text-[13px] sm:grid-cols-2">
            <li>
              <Link
                href="/guides/json-error-messages-explained"
                className="text-blue-700 underline underline-offset-2"
              >
                JSON parse error messages
              </Link>
            </li>
            <li>
              <Link
                href="/guides/json-decode-error"
                className="text-blue-700 underline underline-offset-2"
              >
                JSONDecodeError at line 1 column 1
              </Link>
            </li>
            <li>
              <Link
                href="/guides/no-json-object-could-be-decoded"
                className="text-blue-700 underline underline-offset-2"
              >
                No JSON object could be decoded
              </Link>
            </li>
            <li>
              <Link
                href="/guides/requests-exceptions-jsondecodeerror"
                className="text-blue-700 underline underline-offset-2"
              >
                requests.exceptions.JSONDecodeError
              </Link>
            </li>
          </ul>
        </div>

        <FaqSection items={FAQ} path={PATH} />

        <AdSlot slot="toolBelow" />

        <div className="mt-12">
          <RelatedTools current={PATH} />
        </div>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "API Response Inspector",
          url: absoluteUrl(PATH),
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          description:
            "Inspect pasted API and AI JSON responses locally, with HTML detection, parser errors and a collapsible tree.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          isAccessibleForFree: true,
        }}
      />
    </>
  );
}
