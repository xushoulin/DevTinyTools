import Link from "next/link";
import { CodeBlock, ContentSection, InlineCode, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { GuideShell } from "@/components/guide-shell";
import { getGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const SLUG = "convert-json-to-yaml";
const guide = getGuide(SLUG)!;

export const metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

const TOC = [
  { id: "superset", label: "YAML 1.2 vs YAML 1.1" },
  { id: "typing-traps", label: "Five typing traps" },
  { id: "comments-anchors-streams", label: "Comments, anchors and --- streams" },
  { id: "round-trip", label: "Checking round-trips" },
  { id: "faq", label: "FAQ" },
];

const YAML_TRAPS = [
  {
    yaml: "country: NO",
    yaml11: "false (boolean)",
    yaml12: "\"NO\" (string)",
    fix: "Quote country: \"NO\" if older YAML 1.1 tools also read the file.",
  },
  {
    yaml: "enabled: yes",
    yaml11: "true (boolean)",
    yaml12: "\"yes\" (string)",
    fix: "Use true/false for booleans, or quote \"yes\" for a literal string.",
  },
  {
    yaml: "version: 1.20",
    yaml11: "1.2 (float)",
    yaml12: "1.2 (float)",
    fix: "Always quote versions and image tags: version: \"1.20\".",
  },
  {
    yaml: "zip: 02134",
    yaml11: "1116 (octal int!)",
    yaml12: "2134 (int)",
    fix: "Quote leading-zero codes: zip: \"02134\".",
  },
  {
    yaml: "port: \"8080\"",
    yaml11: "\"8080\" (string)",
    yaml12: "\"8080\" (string)",
    fix: "Drop quotes when you want a number: port: 8080.",
  },
];

const FAQ = [
  {
    question: "Is every JSON file valid YAML?",
    answer:
      "Yes under YAML 1.2. The YAML 1.2 specification is a strict superset of JSON, so any valid JSON document parses cleanly in a YAML 1.2 reader. The reverse is false: YAML comments, unquoted keys, anchors and indentation are all syntax errors in JSON.",
  },
  {
    question: "What is the YAML Norway problem?",
    answer:
      "Under YAML 1.1 (still used by PyYAML's default loader and older CI tools), unquoted yes, no, on, off, y and n are parsed as booleans. A country list containing NO for Norway silently becomes false. YAML 1.2 restricts booleans to true and false, fixing the bug.",
  },
  {
    question: "Why did version: 1.20 turn into 1.2 in JSON?",
    answer:
      "Because unquoted 1.20 is a floating-point number in both YAML and JSON, and trailing decimal zeros carry no numeric meaning. Quote the value as \"1.20\" in YAML so both formats keep it as text.",
  },
  {
    question: "What happens to multi-document YAML files with ---?",
    answer:
      "A single JSON file can hold only one top-level value, so a stream separated by --- markers cannot convert directly into multiple root objects. Clean converters collect every document into a single JSON array in file order.",
  },
  {
    question: "Why do YAML comments and anchors disappear in JSON?",
    answer:
      "JSON has no comment syntax and no anchor/alias mechanism. Converting YAML to JSON expands aliases (&name / *name) into their values and drops # comments permanently, so keep your YAML source when comments matter.",
  },
];

export default function Page() {
  return (
    <GuideShell guide={guide} toc={TOC}>
      <ContentSection id="superset" title="YAML 1.2 is a superset of JSON; YAML 1.1 is not">
        <p>
          Developers often treat JSON and YAML as interchangeable spellings of the same config
          file. Under YAML 1.2 that is nearly true: every JSON value — objects, arrays,
          strings, numbers, booleans and <InlineCode>null</InlineCode> — maps cleanly to YAML.
          The trouble is that older tooling (including Python&apos;s default PyYAML loader and
          many legacy Helm/CI pipelines) still implements YAML 1.1.
        </p>
        <p>
          When you omit quotes in YAML, the parser decides the type from the token&apos;s
          shape. That convenience is where almost every cross-format config bug starts.
        </p>
      </ContentSection>

      <ContentSection id="typing-traps" title="Five typing traps when converting">
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
            <caption className="sr-only">
              How YAML 1.1 and YAML 1.2 interpret ambiguous unquoted scalars
            </caption>
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                <th scope="col" className="px-3 py-2 font-semibold">
                  YAML input
                </th>
                <th scope="col" className="px-3 py-2 font-semibold">
                  YAML 1.1
                </th>
                <th scope="col" className="px-3 py-2 font-semibold">
                  YAML 1.2
                </th>
                <th scope="col" className="px-3 py-2 font-semibold">
                  Safe practice
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 align-top">
              {YAML_TRAPS.map((row) => (
                <tr key={row.yaml}>
                  <td className="px-3 py-2.5 font-mono text-[12px] text-slate-900">{row.yaml}</td>
                  <td className="px-3 py-2.5 font-mono text-[12px] text-slate-600">{row.yaml11}</td>
                  <td className="px-3 py-2.5 font-mono text-[12px] text-slate-800">{row.yaml12}</td>
                  <td className="px-3 py-2.5 text-slate-600">{row.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <CodeBlock>{`# JSON input
{"service":"api","version":"1.20","enabled":"true","port":8080}

# Safe YAML 1.2 output (strings that look numeric or boolean stay quoted)
service: api
version: "1.20"
enabled: "true"
port: 8080`}</CodeBlock>
      </ContentSection>

      <ContentSection id="comments-anchors-streams" title="Comments, anchors and multi-document streams">
        <ProseList
          items={[
            <>
              <strong className="font-medium text-slate-900">Comments are dropped.</strong>{" "}
              JSON has no <InlineCode>#</InlineCode> comment syntax (that is JSONC or JSON5 —
              see{" "}
              <Link
                href="/guides/json5-trailing-commas-and-comments"
                className="text-blue-700 underline underline-offset-2"
              >
                why JSON5 fails in strict parsers
              </Link>
              ). Keep comments in a YAML source file rather than round-tripping through JSON.
            </>,
            <>
              <strong className="font-medium text-slate-900">Anchors expand in place.</strong>{" "}
              <InlineCode>&amp;defaults</InlineCode> and <InlineCode>*defaults</InlineCode> are
              resolved before JSON emission, so every consumer receives the expanded object.
            </>,
            <>
              <strong className="font-medium text-slate-900">Streams become arrays.</strong>{" "}
              Kubernetes manifests often separate objects with <InlineCode>---</InlineCode>.
              A single-document YAML file converts to its root object; a multi-document file
              converts to a JSON array in file order.
            </>,
          ]}
        />
      </ContentSection>

      <ContentSection id="round-trip" title="Checking round-trips before you deploy">
        <p>
          Tabs are forbidden for YAML indentation, and mixing two-space and four-space levels
          within the same mapping stops the parser. Whenever you edit a deployment manifest,
          run it through the{" "}
          <Link href="/json-to-yaml" className="text-blue-700 underline underline-offset-2">
            JSON ↔ YAML converter
          </Link>{" "}
          and click <strong>Swap</strong> to confirm the round-trip returns identical types and
          values.
        </p>
      </ContentSection>

      <FaqSection items={FAQ} path={guide.href} />
    </GuideShell>
  );
}
