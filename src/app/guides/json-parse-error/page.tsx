import Link from "next/link";
import { CodeBlock, ContentSection, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { GuideShell } from "@/components/guide-shell";
import { ToolCtaRow } from "@/components/tool-cta-row";
import { getGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const SLUG = "json-parse-error";
const guide = getGuide(SLUG)!;

export const metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

const TOC = [
  { id: "meaning", label: "What it means" },
  { id: "messages", label: "Common messages" },
  { id: "workflow", label: "Triage workflow" },
  { id: "tools", label: "Choose a tool" },
  { id: "faq", label: "FAQ" },
];

const FAQ = [
  {
    question: "Is a JSON parse error the same as invalid data?",
    answer:
      "No. A parse error means the text does not obey the JSON grammar. A syntactically valid document can still contain missing fields, wrong types or values your application rejects.",
  },
  {
    question: "Why does the error point near the end of the document?",
    answer:
      "Parsers report where they gave up, not always where the mistake began. A missing comma is often noticed only at the next key. Treat the position as a pointer to the surrounding area.",
  },
  {
    question: "What is the most common cause of parse error at position 0?",
    answer:
      "The body did not start with JSON. Common examples are HTML, an empty response, a UTF-8 BOM or a sentence of prose before the document. Print the first bytes before editing the JSON.",
  },
  {
    question: "Can comments and trailing commas be fixed automatically?",
    answer:
      "Yes, when the rewrite tracks string state and reports every change. A global regex can corrupt string values. Use a repair tool that requires a strict parse at the end.",
  },
  {
    question: "Does a parse error mean my JSON file is empty?",
    answer:
      "Only when the message says the input ended while a value was expected. Other parse errors mean the text contains something the grammar does not allow. Check the exact wording first.",
  },
];

const MESSAGES = [
  {
    message: "Unexpected token '<' at position 0",
    cause: "HTML instead of JSON",
    action: "Check the URL, auth and Content-Type before parsing.",
  },
  {
    message: "Unexpected end of JSON input",
    cause: "Empty body or a structure that was never closed",
    action: "Check response length first; then count braces, brackets and quotes.",
  },
  {
    message: "Expected property name or '}'",
    cause: "Trailing comma, unquoted key or comment",
    action: "Remove syntax that standard JSON does not allow.",
  },
  {
    message: "Expecting value: line 1 column 1 (char 0)",
    cause: "Python found no value at the first character",
    action: "Print the first bytes; look for HTML, an empty body or a BOM.",
  },
];

export default function JsonParseErrorPage() {
  return (
    <GuideShell guide={guide} toc={TOC}>
      <ContentSection id="meaning" title="A parse error has a narrow meaning">
        <p>
          A JSON parse error means a parser could not turn the text into a JSON value. It does
          not mean the API is down, the schema is wrong, or the data is semantically invalid.
          Those are separate problems that come after parsing succeeds.
        </p>
        <CodeBlock>{`{"name": "Ada", "tags": ["admin", "billing",],}`}</CodeBlock>
        <p>
          The example fails because of two trailing commas. The values themselves are ordinary
          strings; only the grammar is broken.
        </p>
      </ContentSection>

      <ContentSection id="messages" title="Match the message to the cause">
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-[13px]">
            <caption className="sr-only">Common JSON parse messages and their causes</caption>
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                <th scope="col" className="px-3 py-2 font-semibold">Message</th>
                <th scope="col" className="px-3 py-2 font-semibold">Usual cause</th>
                <th scope="col" className="px-3 py-2 font-semibold">Next action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 align-top">
              {MESSAGES.map((row) => (
                <tr key={row.message}>
                  <td className="px-3 py-2.5 font-mono text-[11px] text-slate-700">{row.message}</td>
                  <td className="px-3 py-2.5 text-slate-600">{row.cause}</td>
                  <td className="px-3 py-2.5 text-slate-600">{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ContentSection>

      <ContentSection id="workflow" title="A short triage workflow">
        <ProseList
          items={[
            "Read the exact message and the reported position.",
            "Print the first forty characters with repr or a similar byte-visible view.",
            "If the body is HTML or empty, fix the request; do not edit JSON that does not exist.",
            "If the body is almost JSON, repair only mechanical faults.",
            "Finish with a strict parse. A repair that still needs a permissive parser is not repaired.",
          ]}
        />
      </ContentSection>

      <ContentSection id="tools" title="Choose the next tool">
        <p>
          Use the{" "}
          <Link href="/api-response-inspector" className="text-blue-700 underline underline-offset-2">
            API Response Inspector
          </Link>{" "}
          when the source is an HTTP response, the{" "}
          <Link href="/json-repair" className="text-blue-700 underline underline-offset-2">
            JSON Repair
          </Link>{" "}
          tool for mechanical syntax faults, and the{" "}
          <Link href="/json-validator" className="text-blue-700 underline underline-offset-2">
            JSON Validator
          </Link>{" "}
          when you need a clean yes/no answer.
        </p>
        <ToolCtaRow
          guide={SLUG}
          tools={[
            { href: "/api-response-inspector", label: "Inspect response", primary: true },
            { href: "/json-repair", label: "Repair JSON" },
            { href: "/json-validator", label: "Validate JSON" },
          ]}
        />
      </ContentSection>

      <FaqSection items={FAQ} path={guide.href} />
    </GuideShell>
  );
}
