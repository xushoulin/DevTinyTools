import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CodeBlock, ContentSection, InlineCode, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { buttonClass } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Fix Broken JSON from APIs and AI Output",
  description:
    "Diagnose broken JSON from an API or AI assistant. Match the parser message to the cause, then repair, validate and format it in your browser.",
  path: "/fix-broken-json",
});

const FAQ = [
  {
    question: "Why does JSON.parse fail at position 0?",
    answer:
      "Position 0 means the parser gave up before it read a value. The input is usually empty, an HTML error page, a login redirect, a BOM or a quoted string that was never decoded. Print the first forty bytes before changing the JSON.",
  },
  {
    question: "Why does AI output fail strict JSON parsing?",
    answer:
      "Assistants often wrap JSON in markdown fences, add a sentence before it, use single quotes or Python literals, leave comments, or truncate the final brace. These are mechanical faults, so they can often be repaired without changing the data.",
  },
  {
    question: "Can I validate data against my own schema here?",
    answer:
      "No. These tools check syntax and generate a schema from a sample. They cannot tell you whether a document satisfies the contract your application expects.",
  },
  {
    question: "Is pasted JSON uploaded?",
    answer:
      "No. Parsing, repair, validation and formatting run in the browser tab. The input is not sent to a server, written to the URL or stored in local storage.",
  },
];

export default function FixBrokenJsonPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Fix broken JSON" }]} />

      <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl">
        Fix broken JSON from APIs and AI output
      </h1>
      <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
        Most “invalid JSON” errors are not mysterious. The first character or the last few
        bytes tell you what happened. This page gives you the shortest path from the error to
        a usable document, and every step runs locally in your browser.
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/json-repair" className={buttonClass("primary")}>
          Repair JSON
        </Link>
        <Link href="/json-validator" className={buttonClass("secondary")}>
          Validate JSON
        </Link>
      </div>

      <ContentSection id="diagnose" title="Diagnose the error first">
        <p>
          Do not start by editing the document. Look at where the parser stopped and what the
          first bytes were. The same message can describe very different inputs.
        </p>
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
            <caption className="sr-only">
              Common JSON parser messages and their usual causes
            </caption>
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                <th scope="col" className="px-3 py-2 font-semibold">What you see</th>
                <th scope="col" className="px-3 py-2 font-semibold">Usual cause</th>
                <th scope="col" className="px-3 py-2 font-semibold">Next step</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 align-top">
              <tr>
                <td className="px-3 py-2.5 font-mono text-[12px] text-slate-800">
                  Unexpected token &apos;&lt;&apos; at position 0
                </td>
                <td className="px-3 py-2.5 text-slate-600">The API returned HTML, not JSON.</td>
                <td className="px-3 py-2.5 text-slate-600">
                  <Link href="/guides/json-unexpected-token-at-position-0" className="text-blue-700 underline underline-offset-2">
                    Read the position-0 guide
                  </Link>
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2.5 font-mono text-[12px] text-slate-800">
                  Unexpected end of JSON input
                </td>
                <td className="px-3 py-2.5 text-slate-600">The body is empty or the document was cut off.</td>
                <td className="px-3 py-2.5 text-slate-600">
                  <Link href="/guides/json-unexpected-end-of-json-input" className="text-blue-700 underline underline-offset-2">
                    Compare six truncations
                  </Link>
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2.5 font-mono text-[12px] text-slate-800">
                  Expecting property name enclosed in double quotes
                </td>
                <td className="px-3 py-2.5 text-slate-600">A trailing comma, comment or unquoted key.</td>
                <td className="px-3 py-2.5 text-slate-600">
                  <Link href="/json-repair" className="text-blue-700 underline underline-offset-2">
                    Repair the syntax
                  </Link>
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2.5 font-mono text-[12px] text-slate-800">
                  Expecting value: line 1 column 1 (char 0)
                </td>
                <td className="px-3 py-2.5 text-slate-600">An empty body, web page or already decoded BOM.</td>
                <td className="px-3 py-2.5 text-slate-600">
                  <Link href="/guides/json-decode-error" className="text-blue-700 underline underline-offset-2">
                    Read the decode-error guide
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <CodeBlock>{`const body = response.content;
console.log(repr(body[:40]));  // empty, HTML, BOM, or JSON?`}</CodeBlock>
      </ContentSection>

      <ContentSection id="ai-output" title="Repair AI output without changing the data">
        <p>
          A model may wrap JSON in fences, add prose, use <InlineCode>True</InlineCode> or{" "}
          <InlineCode>None</InlineCode>, leave comments and trailing commas, or stop before the
          closing brace. The repair tool applies only mechanical rewrites and reports every
          change.
        </p>
        <ProseList
          items={[
            <>
              <strong className="font-medium text-slate-900">Remove presentation, not data.</strong>{" "}
              Fences and preambles are formatting. Values are not.
            </>,
            <>
              <strong className="font-medium text-slate-900">Fix syntax in a stable order.</strong>{" "}
              Quotes and property names come before structural repairs.
            </>,
            <>
              <strong className="font-medium text-slate-900">Accept only strict JSON.</strong>{" "}
              A repaired result is shown only after <InlineCode>JSON.parse</InlineCode> accepts it.
            </>,
          ]}
        />
        <Link href="/guides/repair-llm-json-output" className="text-sm text-blue-700 underline underline-offset-2">
          Read the six common AI JSON failures
        </Link>
      </ContentSection>

      <ContentSection id="workflow" title="A three-step workflow">
        <ol className="mt-1 space-y-3 text-sm leading-relaxed text-slate-600">
          <li>
            <strong className="font-medium text-slate-900">Repair</strong> the document with{" "}
            <Link href="/json-repair" className="text-blue-700 underline underline-offset-2">JSON Repair</Link>.
          </li>
          <li>
            <strong className="font-medium text-slate-900">Validate</strong> it with{" "}
            <Link href="/json-validator" className="text-blue-700 underline underline-offset-2">JSON Validator</Link>{" "}
            to see the exact position if anything remains.
          </li>
          <li>
            <strong className="font-medium text-slate-900">Format or convert</strong> it with{" "}
            <Link href="/json-formatter" className="text-blue-700 underline underline-offset-2">JSON Formatter</Link>{" "}
            or one of the converters.
          </li>
        </ol>
      </ContentSection>

      <FaqSection items={FAQ} path="/fix-broken-json" title="Questions about broken JSON" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "Fix Broken JSON",
          url: `${SITE_URL}/fix-broken-json`,
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          description:
            "Diagnose and repair broken JSON from APIs and AI assistants in the browser.",
          isAccessibleForFree: true,
        }}
      />
    </div>
  );
}
