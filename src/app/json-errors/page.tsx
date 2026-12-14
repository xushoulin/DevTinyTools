import Link from "next/link";
import { ContentSection, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { ToolPageHeader } from "@/components/tool-page-header";
import { buttonClass } from "@/components/ui/button";
import { GUIDES } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

const PATH = "/json-errors";

export const metadata = pageMetadata({
  title: "JSON Errors Hub - Diagnose Parse Errors",
  description:
    "Diagnose common JSON errors by the exact message: parse error, no JSON object could be decoded, requests JSONDecodeError and unexpected end of input. Fix each locally.",
  path: PATH,
});

const ERROR_GUIDE_SLUGS = [
  "json-parse-error",
  "no-json-object-could-be-decoded",
  "requests-exceptions-jsondecodeerror",
  "json-unexpected-end-of-json-input",
  "json-decode-error",
  "json-error-messages-explained",
];

const FAQ = [
  {
    question: "Which JSON error should I start with?",
    answer:
      "Start with the exact message, not the symptom. If the parser says it could not decode an object, read the first bytes. If it says the input ended unexpectedly, check whether the body is empty or truncated. If the message names JSONDecodeError, check whether Python or Requests is reporting it.",
  },
  {
    question: "Why do different tools show different messages for the same file?",
    answer:
      "Each parser reports its own internal state. V8, Python, MySQL and Requests use different wording and sometimes different positions. The file can be the same while the diagnosis sounds unrelated.",
  },
  {
    question: "Can every JSON error be repaired automatically?",
    answer:
      "No. Mechanical faults such as comments, trailing commas, single quotes, Python literals and truncated tails can often be repaired with a recorded rewrite. An HTML login page, an empty response or a missing field cannot be reconstructed from the text.",
  },
  {
    question: "Does this hub upload my payload?",
    answer:
      "No. The guides and linked tools run in the browser. No payload is sent to a server, stored in a database or written to analytics events.",
  },
];

export default function JsonErrorsHubPage() {
  const guides = ERROR_GUIDE_SLUGS.map((slug) => GUIDES.find((guide) => guide.slug === slug))
    .filter((guide): guide is (typeof GUIDES)[number] => guide !== undefined);

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <ToolPageHeader
          crumbs={[
            { label: "Home", href: "/" },
            { label: "JSON errors" },
          ]}
          title="JSON Errors"
          description="Find the guide that matches the exact parser message, then use a local tool to inspect, repair or validate the document."
        />

        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="/api-response-inspector" className={buttonClass("primary")}>
            Inspect a response
          </Link>
          <Link href="/json-repair" className={buttonClass("secondary")}>
            Repair JSON
          </Link>
          <Link href="/json-validator" className={buttonClass("secondary")}>
            Validate JSON
          </Link>
          <Link href="/json-viewer" className={buttonClass("secondary")}>
            View JSON tree
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={guide.href}
              className="group flex h-full flex-col rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                {guide.topic}
              </span>
              <span className="mt-2 text-base font-medium text-slate-900 group-hover:underline">
                {guide.title}
              </span>
              <span className="mt-2 text-sm leading-relaxed text-slate-600">{guide.summary}</span>
              <span className="mt-auto pt-4 text-xs font-medium text-slate-500">
                {guide.readingMinutes} min read
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <ContentSection id="triage" title="A three-step triage">
            <ProseList
              items={[
                "Read the first bytes. If they start with <html or <!doctype, the response is HTML, not JSON.",
                "Read the exact message. “End of input”, “expecting value” and “could not decode” point to different parser states.",
                "Choose the tool only after the diagnosis: inspect structure, repair mechanical faults, or validate syntax.",
              ]}
            />
          </ContentSection>

          <ContentSection id="limits" title="What cannot be recovered">
            <p>
              A parser error tells you where parsing stopped, not what the server intended to
              send. Missing fields after a truncation were never generated. An authentication
              page cannot be turned into the API payload behind it. A valid document can still
              contain the wrong data.
            </p>
            <p>
              These limits are why the hub starts with diagnosis rather than with a single
              “fix everything” button.
            </p>
          </ContentSection>
        </div>

        <div className="mt-12">
          <FaqSection items={FAQ} path={PATH} />
        </div>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "JSON Errors",
          url: absoluteUrl(PATH),
          description: "Guides and tools for diagnosing JSON parser errors locally.",
        }}
      />
    </>
  );
}
