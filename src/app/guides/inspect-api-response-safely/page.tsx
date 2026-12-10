import Link from "next/link";
import { CodeBlock, ContentSection, InlineCode, ProseList, StepList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { GuideShell } from "@/components/guide-shell";
import { getGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const SLUG = "inspect-api-response-safely";
const guide = getGuide(SLUG)!;

export const metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

const TOC = [
  { id: "not-json", label: "Not JSON" },
  { id: "json-error-body", label: "JSON error body" },
  { id: "structure", label: "Structure" },
  { id: "workflow", label: "Workflow" },
  { id: "faq", label: "FAQ" },
];

const FAQ = [
  {
    question: "What if the response starts with a BOM or whitespace?",
    answer:
      "A UTF-8 BOM can appear before the first brace and may cause a parser to reject an otherwise valid document. Whitespace is fine. Inspect the raw bytes if a body looks correct but still fails at position 0.",
  },
  {
    question: "Does a 200 status code mean the body is JSON?",
    answer:
      "No. A single-page-app fallback often returns index.html with HTTP 200 for an unknown API path. Check the content type and the first bytes before parsing.",
  },
  {
    question: "Should I log the full response when debugging?",
    answer:
      "Only when you know it contains no secrets. API responses frequently carry emails, tokens and internal IDs. A local viewer lets you inspect the shape without sending the body to a third party.",
  },
  {
    question: "What is the difference between an API error and a parse error?",
    answer:
      "A parse error means the body is not valid JSON. An API error is a valid document whose fields describe a failed request. Both can be inspected locally, but they need different next steps.",
  },
];

export default function InspectApiResponseSafelyPage() {
  return (
    <GuideShell guide={guide} toc={TOC}>
      <ContentSection id="not-json" title="First: is it actually JSON?">
        <p>
          A surprising number of “JSON bugs” are responses that never contained JSON. A login
          page, a proxy challenge, a SPA fallback or a plain-text timeout message can all arrive
          where an API response was expected.
        </p>
        <CodeBlock>{`<!doctype html>
<html><head><title>Sign in</title></head>...`}</CodeBlock>
        <p>
          If the first non-whitespace character is <InlineCode>{"<"}</InlineCode>, stop parsing.
          Check the URL, authentication and <InlineCode>Content-Type</InlineCode> header instead.
        </p>
      </ContentSection>

      <ContentSection id="json-error-body" title="A JSON error body is still JSON">
        <p>
          A failed API call often returns a perfectly valid document. This one parses cleanly,
          but it is not the data your application was expecting:
        </p>
        <CodeBlock>{`{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Token expired"
  }
}`}</CodeBlock>
        <p>
          The useful signal is the structure, not the parser. Read the top-level keys first and
          look for an <InlineCode>error</InlineCode>, <InlineCode>message</InlineCode> or{" "}
          <InlineCode>status</InlineCode> field before debugging individual records.
        </p>
      </ContentSection>

      <ContentSection id="structure" title="Read the shape before the values">
        <ProseList
          items={[
            "Top-level type: object, array or scalar. An array where you expected an object is usually the wrong endpoint.",
            "Key count and names: missing or renamed keys point to an API version change.",
            "Array length: zero can mean no data, but also a filter that matched nothing.",
            "Nulls: a null field is different from a missing field, and both are different from an empty string.",
          ]}
        />
        <p>
          A tree view is faster than reading minified output because you can collapse branches
          you do not need and follow only the path that matters.
        </p>
      </ContentSection>

      <ContentSection id="workflow" title="A repeatable four-step check">
        <StepList
          steps={[
            { title: "Check the first bytes", body: "HTML means stop and fix the request." },
            { title: "Parse strictly", body: "A parser error is a syntax problem, not a data problem." },
            { title: "Inspect the tree", body: "Look at the root type, keys and array lengths." },
            {
              title: "Choose the next tool",
              body: "Repair mechanical faults, validate syntax, or infer a schema for the real contract.",
            },
          ]}
        />
        <p>
          The <Link href="/api-response-inspector" className="text-blue-700 underline underline-offset-2">API Response Inspector</Link>{" "}
          follows exactly these steps and runs locally in the browser.
        </p>
      </ContentSection>

      <FaqSection items={FAQ} path={guide.href} />
    </GuideShell>
  );
}
