import Link from "next/link";
import { CodeBlock, ContentSection, InlineCode, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { GuideShell } from "@/components/guide-shell";
import { ToolCtaRow } from "@/components/tool-cta-row";
import { getGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const SLUG = "what-is-a-json-file";
const guide = getGuide(SLUG)!;

export const metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

const TOC = [
  { id: "definition", label: "Definition" },
  { id: "shape", label: "The five value types" },
  { id: "example", label: "Example" },
  { id: "file-name", label: "File name and content type" },
  { id: "jsonl", label: "JSON vs JSONL" },
  { id: "faq", label: "FAQ" },
];

const FAQ = [
  {
    question: "Is JSON a programming language?",
    answer:
      "No. JSON is a data format. It has no variables, functions or executable instructions. A program reads the text into values it can use, and writes values back out in the same strict grammar.",
  },
  {
    question: "Why do APIs return JSON instead of plain text?",
    answer:
      "Plain text has no shared structure, so every client has to guess where one value ends and the next begins. JSON gives objects, arrays and scalar values a grammar that almost every language can parse without custom code.",
  },
  {
    question: "Can a JSON file contain comments?",
    answer:
      "No. Standard JSON has no comment syntax. A file with // or /* */ comments might be JSONC or JSON5, and a strict JSON parser will reject it. Remove the comments before sending it as application/json.",
  },
  {
    question: "What is the difference between JSON and a JavaScript object literal?",
    answer:
      "JSON requires double-quoted keys, forbids trailing commas and comments, and allows only strings, numbers, booleans, null, arrays and objects. JavaScript object literals allow unquoted keys, single quotes, comments and functions.",
  },
  {
    question: "Does a .json extension make a file valid JSON?",
    answer:
      "No. The extension is only a name. The content has to contain exactly one JSON value and obey the grammar. The server should also send application/json when the body is a JSON document.",
  },
];

export default function WhatIsAJsonFilePage() {
  return (
    <GuideShell guide={guide} toc={TOC}>
      <ContentSection id="definition" title="A JSON file stores structured data as text">
        <p>
          JSON stands for JavaScript Object Notation. A JSON file is a plain-text document that
          uses that notation to represent data. It is called “JavaScript” because the notation
          came from JavaScript object literals, but JSON itself is not JavaScript and can be
          read by virtually every programming language.
        </p>
        <p>
          Most APIs, config files and AI tools use it for the same reason: the format is small,
          readable and has a strict grammar that machines can check.
        </p>
      </ContentSection>

      <ContentSection id="shape" title="Only five kinds of value">
        <ProseList
          items={[
            <>
              <strong className="font-medium text-slate-900">Object:</strong> a set of
              name/value pairs inside braces.
            </>,
            <>
              <strong className="font-medium text-slate-900">Array:</strong> an ordered list
              inside square brackets.
            </>,
            <>
              <strong className="font-medium text-slate-900">String:</strong> Unicode text
              inside straight double quotes.
            </>,
            <>
              <strong className="font-medium text-slate-900">Number and boolean:</strong>{" "}
              <InlineCode>42</InlineCode>, <InlineCode>12.5</InlineCode>, <InlineCode>true</InlineCode>{" "}
              or <InlineCode>false</InlineCode>.
            </>,
            <>
              <strong className="font-medium text-slate-900">Null:</strong> an explicit empty
              value, written <InlineCode>null</InlineCode>.
            </>,
          ]}
        />
      </ContentSection>

      <ContentSection id="example" title="A complete example">
        <CodeBlock>{`{
  "name": "Ada",
  "active": true,
  "roles": ["admin", "billing"],
  "profile": null
}`}</CodeBlock>
        <p>
          The file has one top-level object with four keys. A parser can turn it into a value in
          any language, then the application decides what those fields mean.
        </p>
        <p>
          Paste this into the <Link href="/json-viewer" className="text-blue-700 underline underline-offset-2">JSON Viewer</Link>{" "}
          to expand each object and array as a tree.
        </p>
      </ContentSection>

      <ContentSection id="file-name" title="The file name is not the contract">
        <p>
          A file called <InlineCode>data.json</InlineCode> can still contain invalid JSON, and a
          response with no file name can contain perfectly valid JSON. What matters is the
          content: exactly one top-level value, double-quoted object keys, no trailing commas and
          no comments.
        </p>
        <p>
          When an API sends JSON, the response should also declare{" "}
          <InlineCode>Content-Type: application/json</InlineCode>. If the body starts with{" "}
          <InlineCode>{"<"}</InlineCode> or <InlineCode>{"<!doctype"}</InlineCode>, the server
          returned HTML, not JSON.
        </p>
      </ContentSection>

      <ContentSection id="jsonl" title="JSON is not JSONL">
        <p>
          A JSON document contains one top-level value. JSON Lines, also called NDJSON, stores
          many independent JSON documents, one per line. A strict parser rejects JSONL because
          it sees extra content after the first value.
        </p>
        <CodeBlock>{`{"id":1,"ok":true}
{"id":2,"ok":false}`}</CodeBlock>
        <p>
          That is a valid two-line JSONL file, not one JSON document. To inspect it as ordinary
          JSON, wrap the lines in an array first.
        </p>
      </ContentSection>

      <ContentSection id="next-step" title="Choose the next tool">
        <p>
          Use the{" "}
          <Link href="/json-viewer" className="text-blue-700 underline underline-offset-2">
            JSON Viewer
          </Link>{" "}
          to explore an existing document, the{" "}
          <Link href="/json-validator" className="text-blue-700 underline underline-offset-2">
            JSON Validator
          </Link>{" "}
          to run a strict syntax check, or the{" "}
          <Link href="/json-formatter" className="text-blue-700 underline underline-offset-2">
            JSON Formatter & Beautifier
          </Link>{" "}
          to make a payload readable. All three run locally in the browser.
        </p>
        <ToolCtaRow
          guide={SLUG}
          tools={[
            { href: "/json-viewer", label: "View JSON", primary: true },
            { href: "/json-validator", label: "Validate JSON" },
            { href: "/json-formatter", label: "Beautify JSON" },
          ]}
        />
      </ContentSection>

      <FaqSection items={FAQ} path={guide.href} />
    </GuideShell>
  );
}
