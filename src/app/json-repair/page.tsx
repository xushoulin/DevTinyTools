import Link from "next/link";
import { AdSlot } from "@/components/ad-slot";
import { ContentSection, InlineCode, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { RelatedTools } from "@/components/related-tools";
import { ToolPageHeader } from "@/components/tool-page-header";
import { JsonRepairTool } from "@/components/tools/json-repair-tool";
import { WorkedExample } from "@/components/worked-example";
import { SampleLinks } from "@/components/sample-links";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

const PATH = "/json-repair";

export const metadata = pageMetadata({
  title: "JSON Repair - Fix Broken JSON Online",
  description:
    "Fix broken JSON online for free. Removes fences, comments and trailing commas, fixes quotes and Python literals, and reports every change.",
  path: PATH,
});

const FAQ = [
  {
    question: "What kinds of broken JSON does this fix?",
    answer:
      "It removes markdown fences and surrounding prose, strips line and block comments, replaces single-quoted strings with double-quoted ones, quotes bare property names, converts Python literals (True, False, None) and non-finite numbers (NaN, Infinity) to JSON values, removes trailing commas, normalises curly quotes, escapes literal control characters inside strings, and closes objects, arrays or strings that were cut off at the end.",
  },
  {
    question: "How do I know what was changed?",
    answer:
      "Every edit is listed under “What changed” with its type, a plain-English description, an approximate line number and the offending snippet. Nothing is applied silently — if a document is already valid, the tool says so and changes nothing.",
  },
  {
    question: "Will this ever guess a value or lose my data?",
    answer:
      "No. The repair only performs mechanical rewrites: quoting, normalising, removing syntax that JSON forbids and closing unmatched delimiters. It never invents a value, and it refuses to present a result unless a strict JSON.parse accepts it. When it cannot reach a valid document, it says so and shows no usable output.",
  },
  {
    question: "Why not just use a more permissive parser?",
    answer:
      "A permissive parser (for JSONC or JSON5) accepts comments and trailing commas but not the other faults LLMs produce, such as Python literals, single quotes or a truncated tail. The goal here is to produce strict RFC 8259 JSON that any downstream tool will accept, not to read the document loosely.",
  },
  {
    question: "Does it handle newline-delimited JSON (NDJSON or JSONL)?",
    answer:
      "No. Several objects on separate lines are not one JSON document, so a repair that joins them would change the data's meaning. Paste one record at a time, or wrap the lines in an array before using this tool.",
  },
  {
    question: "Does repair preserve large integers exactly?",
    answer:
      "The repair step works on the text, so a 19-digit ID is never parsed into a JavaScript number and rounded. The final validation parse uses the browser's parser, but the text you get back keeps the original digits. Avoid running the result through a formatter that parses and re-serialises if those digits matter — see the precision guide below.",
  },
  {
    question: "Is my JSON uploaded anywhere?",
    answer:
      "No. Repair, validation and display all happen in this browser tab. Nothing is sent to a server, stored in localStorage, or included in an analytics event.",
  },
];

const REPAIRS = [
  {
    symptom: "```json … ``` around the output",
    action: "Fence removed",
    note: "Common when copying an answer from a chat assistant.",
  },
  {
    symptom: "Text before or after the document",
    action: "Surrounding prose removed",
    note: "Only text outside the outermost braces or brackets is removed.",
  },
  {
    symptom: "// comment or /* comment */",
    action: "Comment stripped",
    note: "JSON has no comment syntax; JSONC does.",
  },
  {
    symptom: "'name': 'Ada'",
    action: "Quotes normalised to double",
    note: "Internal double quotes are escaped, not dropped.",
  },
  {
    symptom: "{name: 'Ada'}",
    action: "Property name quoted",
    note: "Bare identifiers used as keys are wrapped in double quotes.",
  },
  {
    symptom: "True, False, None",
    action: "Mapped to true, false, null",
    note: "Python and JavaScript spellings of the same three values.",
  },
  {
    symptom: "NaN, Infinity, -Infinity",
    action: "Replaced with null",
    note: "JSON has no representation for these numbers.",
  },
  {
    symptom: "[1, 2,] or {\"a\": 1,}",
    action: "Trailing comma removed",
    note: "A comma may separate members but not follow the last one.",
  },
  {
    symptom: "Curly quotes “ ” ‘ ’",
    action: "Normalised to straight quotes",
    note: "Straight quotes are what the JSON grammar requires.",
  },
  {
    symptom: "Document stops mid-object or mid-string",
    action: "Open delimiters closed",
    note: "Only the delimiters that are actually open are added.",
  },
];

export default function JsonRepairPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <ToolPageHeader
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Tools", href: "/tools" },
            { label: "JSON Repair" },
          ]}
          title="JSON Repair"
          description="Fix the small things that make a JSON document fail: a code fence, a trailing comma, a Python boolean, single quotes, a comment, or a cut-off tail. You see every change, and the result must pass a strict parse before it is shown."
        />

        <div className="mt-6">
          <JsonRepairTool />
        </div>

        <div className="mt-10">
          <ContentSection id="worked-example" title="A worked example">
            <p>Repair only applies mechanical rewrites. Every change is reported, so you can see what the tool decided.</p>
            <WorkedExample
              input={"\`\`\`json\n{\n  name: \"Ada\",\n  active: True,\n}\n\`\`\`"}
              output={"{\n  \"name\": \"Ada\",\n  \"active\": true\n}\n\nChanges:\n- removed markdown fence\n- quoted bare key: name\n- quoted bare key: active\n- True -> true\n- removed trailing comma"}
              takeaway={"A strict JSON.parse must accept the result before the repaired document is shown."}
            />
            <SampleLinks
              href={PATH}
              labels={[
                { sample: "default", label: "LLM output" },
                { sample: "trailing-comma", label: "Trailing comma" },
                { sample: "api-response", label: "Fenced response" },
              ]}
            />
          </ContentSection>
        </div>

        <AdSlot slot="toolBelow" />

        <div className="mt-12 space-y-10">
          <ContentSection id="how-to" title="How to repair a document">
            <ProseList
              items={[
                <>
                  Paste the broken text, including any code fence or chatty text around it.
                  The tool extracts the document first.
                </>,
                <>
                  Press{" "}
                  <strong className="font-medium text-slate-900">Repair JSON</strong>. Each
                  rewrite is recorded below the button.
                </>,
                <>
                  Copy the repaired text, or press{" "}
                  <strong className="font-medium text-slate-900">Use as input</strong> to run
                  another pass — for example to validate it afterwards.
                </>,
              ]}
            />
            <p>
              If the pasted text is already valid, nothing is rewritten. A repair that cannot
              reach a strict parse is never shown as a result, so you will not be handed text
              that still fails downstream.
            </p>
          </ContentSection>

          <ContentSection id="what-it-fixes" title="What it fixes, and what it does not">
            <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
              <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
                <caption className="sr-only">
                  Broken JSON symptoms and the repair applied to each
                </caption>
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                    <th scope="col" className="px-3 py-2 font-semibold">You pasted</th>
                    <th scope="col" className="px-3 py-2 font-semibold">Repair applied</th>
                    <th scope="col" className="px-3 py-2 font-semibold">Why it matters</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 align-top">
                  {REPAIRS.map((row) => (
                    <tr key={row.symptom}>
                      <td className="px-3 py-2.5 font-mono text-[12px] text-slate-800">{row.symptom}</td>
                      <td className="px-3 py-2.5 text-slate-700">{row.action}</td>
                      <td className="px-3 py-2.5 text-slate-600">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ContentSection>

          <ContentSection id="llm-output" title="Why assistant output breaks">
            <p>
              A language model writes JSON the way it writes prose: with a fence around it, a
              sentence before it, and the occasional Python value borrowed from a code
              sample. None of those are valid under{" "}
              <a
                href="https://www.rfc-editor.org/rfc/rfc8259"
                className="text-blue-700 underline underline-offset-2"
                rel="noopener noreferrer"
                target="_blank"
              >
                RFC 8259
              </a>
              , but all of them are easy to reverse mechanically.
            </p>
            <p>
              The difficult case is truncation. When a response hits its token limit mid-object,
              the text stops where the model stopped. Closing the open braces makes the text
              parseable, but it cannot restore the fields that were never generated. Treat a
              repaired truncation as a partial document, not as the complete answer.
            </p>
            <p>
              For the reasoning behind the individual messages a strict parser produces, read{" "}
              <Link
                href="/guides/json-error-messages-explained"
                className="text-blue-700 underline underline-offset-2"
              >
                JSON parse errors, decoded
              </Link>
              . If the file came from a config editor rather than a model, the failure is
              usually a comment or a trailing comma — the subject of{" "}
              <Link
                href="/guides/json5-trailing-commas-and-comments"
                className="text-blue-700 underline underline-offset-2"
              >
                why JSON5 fails
              </Link>
              .
            </p>
          </ContentSection>

          <ContentSection id="limits" title="Where to be careful">
            <ProseList
              items={[
                <>
                  <strong className="font-medium text-slate-900">Duplicate keys.</strong> If the
                  same name appears twice in one object, repair keeps both in the text. A later
                  parser will usually keep only the last value, so check the document if
                  duplicates matter to you.
                </>,
                <>
                  <strong className="font-medium text-slate-900">Numbers like 0xFF or .5.</strong>{" "}
                  JSON forbids them and this tool does not rewrite them into decimal, because
                  guessing the intended number would change your data.
                </>,
                <>
                  <strong className="font-medium text-slate-900">Valid but wrong.</strong> Repair
                  only addresses syntax. A document that parses can still have the wrong types,
                  missing fields or stale values.
                </>,
                <>
                  <strong className="font-medium text-slate-900">Large integers.</strong> Repair
                  never parses your text into a JavaScript number, so{" "}
                  <InlineCode>9007199254740993</InlineCode> keeps its last digit. Formatting the
                  result afterwards does the opposite — see{" "}
                  <Link
                    href="/guides/why-json-numbers-lose-precision"
                    className="text-blue-700 underline underline-offset-2"
                  >
                    why JSON numbers lose precision
                  </Link>
                  .
                </>,
              ]}
            />
          </ContentSection>

          <FaqSection items={FAQ} path={PATH} />

          <RelatedTools current={PATH} />
        </div>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "JSON Repair",
          url: absoluteUrl(PATH),
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          description:
            "Repair broken JSON in the browser with an auditable list of every change and a strict-parse guarantee.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          isAccessibleForFree: true,
        }}
      />
    </>
  );
}
