import Link from "next/link";
import { CodeBlock, ContentSection, InlineCode, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { GuideShell } from "@/components/guide-shell";
import { ToolCtaRow } from "@/components/tool-cta-row";
import { getGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const SLUG = "debug-broken-ai-json-response";
const guide = getGuide(SLUG)!;

export const metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

const TOC = [
  { id: "symptoms", label: "Common symptoms" },
  { id: "fences", label: "Fences and prose" },
  { id: "literals", label: "Literals and comments" },
  { id: "truncation", label: "Truncation" },
  { id: "workflow", label: "Workflow" },
  { id: "faq", label: "FAQ" },
];

const FAQ = [
  {
    question: "Can a repair tool recover fields missing from a truncated response?",
    answer:
      "No. Closing the open braces can make the partial document parseable, but tokens after the cutoff were never generated. Treat a truncated response as incomplete data.",
  },
  {
    question: "Why can't I just remove all single quotes with a regex?",
    answer:
      "A global replacement also edits string values. Replacing apostrophes inside names or text changes the data. Safe repair scans with string state and only rewrites structural syntax.",
  },
  {
    question: "Does JSON mode stop all malformed output?",
    answer:
      "It prevents most packaging faults but does not guarantee business correctness. A constrained decoder can still return values your application does not expect, so validate the result.",
  },
  {
    question: "Is repaired JSON safe to trust?",
    answer:
      "Only the syntax is trustworthy. A strict parse proves the document can be read; it does not prove that the model produced the right values.",
  },
];

export default function DebugBrokenAiJsonResponsePage() {
  return (
    <GuideShell guide={guide} toc={TOC}>
      <ContentSection id="symptoms" title="Almost-JSON is a packaging problem">
        <p>
          Models write for readers. They wrap blocks in fences, add a sentence before the data,
          borrow Python literals and stop when a token limit arrives. None of those habits
          changes the intended values, but all of them break a strict parser.
        </p>
        <ProseList
          items={[
            "A fence around the object is presentation, not data.",
            "Prose before the first brace must be removed without touching string contents.",
            "True, False and None are Python spellings; JSON uses true, false and null.",
            "A missing final brace means the response was cut off.",
          ]}
        />
      </ContentSection>

      <ContentSection id="fences" title="Remove fences and prose first">
        <CodeBlock>{`Here is the result:
\`\`\`json
{"name": "Ada", "active": true}
\`\`\``}</CodeBlock>
        <p>
          The safe approach is to find the outermost opening brace or bracket and the matching
          closing character, then discard only the text outside that range. Removing every
          backtick globally would corrupt a string that legitimately contains a code snippet.
        </p>
      </ContentSection>

      <ContentSection id="literals" title="Rewrite literals without editing data">
        <p>
          A mechanical rewrite has to know whether it is inside a string. Replacing{" "}
          <InlineCode>True</InlineCode> everywhere would turn the harmless string{" "}
          <InlineCode>{'"True story"'}</InlineCode> into <InlineCode>{'"true story"'}</InlineCode>.
        </p>
        <CodeBlock>{`{"approved": True, "note": "True story"}
→
{"approved": true, "note": "True story"}`}</CodeBlock>
        <p>
          The <Link href="/json-repair" className="text-blue-700 underline underline-offset-2">JSON Repair</Link>{" "}
          tool applies these rewrites locally and reports every change it made.
        </p>
      </ContentSection>

      <ContentSection id="truncation" title="Truncation is different from a syntax mistake">
        <p>
          A response that ends after <InlineCode>{"{\"items\": ["}</InlineCode> is incomplete.
          Closing the array and object may produce a parseable document, but the missing items
          are gone. Never present a repaired truncation as a complete answer.
        </p>
      </ContentSection>

      <ContentSection id="workflow" title="A safe debugging order">
        <ProseList
          items={[
            "Inspect the first bytes and the error message.",
            "Extract the outermost JSON value from fences or prose.",
            "Apply only the mechanical rewrites the document needs.",
            "Require a strict JSON.parse before using the result.",
            "Validate the fields against your real contract after parsing.",
          ]}
        />
        <ToolCtaRow
          guide={SLUG}
          tools={[
            { href: "/json-repair", label: "Repair JSON", primary: true },
            { href: "/json-validator", label: "Validate JSON" },
            { href: "/api-response-inspector", label: "Inspect response" },
          ]}
        />
      </ContentSection>

      <FaqSection items={FAQ} path={guide.href} />
    </GuideShell>
  );
}
