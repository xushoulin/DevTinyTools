import { AdSlot } from "@/components/ad-slot";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { RelatedTools } from "@/components/related-tools";
import { ToolPageHeader } from "@/components/tool-page-header";
import { TrackedLink } from "@/components/tracked-link";
import { JsonViewerTool } from "@/components/tools/json-viewer-tool";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

const PATH = "/json-viewer";

export const metadata = pageMetadata({
  title: "JSON Viewer - View JSON Tree Online Free",
  description:
    "View JSON online as an expandable tree. Parse nested objects and arrays, check what a JSON file is, and see syntax errors in your browser. Nothing is uploaded.",
  path: PATH,
});

const FAQ = [
  {
    question: "What is a JSON file?",
    answer:
      "A JSON file is a plain-text document that stores data as objects, arrays and values such as strings, numbers, booleans and null. It uses .json as the usual extension, but the format is defined by the text, not the file name. APIs, configuration files and AI tools all use it because most programming languages can read it.",
  },
  {
    question: "Is a JSON file the same as a JavaScript object?",
    answer:
      "No. JSON is a data format with a strict grammar: keys and strings use double quotes, comments and trailing commas are not allowed, and values are limited to strings, numbers, booleans, null, arrays and objects. JavaScript objects are a programming-language feature and allow much more.",
  },
  {
    question: "Does this JSON viewer support JSONL or NDJSON?",
    answer:
      "No. JSONL and NDJSON contain several independent JSON documents, one per line. A single JSON document must contain exactly one top-level value. Validate those files one line at a time, or wrap the lines in an array first.",
  },
  {
    question: "Is this JSON viewer a beautifier?",
    answer:
      "It parses and shows structure, but the JSON Formatter page is the right tool for beautifying. Use this viewer to understand what is in a document, then format it for a ticket, log or editor.",
  },
];

export default function JsonViewerPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <ToolPageHeader
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Tools", href: "/#tools" },
            { label: "JSON Viewer" },
          ]}
          title="JSON Viewer"
          description="Paste JSON and explore its structure as a collapsible tree. Every value is parsed locally in your browser."
        />

        <div className="mt-6">
          <JsonViewerTool />
        </div>

        <div className="mt-6 rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Need to work with a larger payload?
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                The viewer stays free. Pro raises the document cap on converters,
                diff and code generators with one lifetime license.
              </p>
            </div>
            <TrackedLink
              href="/json-viewer-pro"
              className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:border-slate-400 hover:bg-slate-50"
              eventName="pro_cta_click"
              params={{ location: "viewer_banner" }}
            >
              See Pro
            </TrackedLink>
          </div>
        </div>

        <AdSlot slot="toolBelow" />

        <div className="mt-12">
          <FaqSection items={FAQ} path={PATH} />
        </div>

        <div className="mt-12">
          <RelatedTools current={PATH} />
        </div>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "JSON Viewer",
          url: absoluteUrl(PATH),
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          description:
            "Inspect JSON as an expandable tree in your browser without uploading the document.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          isAccessibleForFree: true,
        }}
      />
    </>
  );
}
