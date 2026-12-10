import Link from "next/link";
import { CodeBlock, ContentSection, InlineCode, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { GuideShell } from "@/components/guide-shell";
import { getGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const SLUG = "validate-json-before-api-call";
const guide = getGuide(SLUG)!;

export const metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

const TOC = [
  { id: "syntax", label: "Syntax only" },
  { id: "types", label: "Types and IDs" },
  { id: "contract", label: "Contract" },
  { id: "workflow", label: "Workflow" },
  { id: "faq", label: "FAQ" },
];

const FAQ = [
  {
    question: "Does valid JSON mean the API will accept the request?",
    answer:
      "No. Syntax validation only proves the body is well formed. Required fields, ranges, enums and business rules still need to be checked against the real API contract.",
  },
  {
    question: "Why did my 19-digit ID change after formatting?",
    answer:
      "JavaScript numbers are IEEE-754 doubles. Integers above 2^53 lose precision the moment JSON.parse reads them. Send IDs as strings when the API allows it.",
  },
  {
    question: "Can I validate a request body locally without uploading it?",
    answer:
      "Yes. A browser-based validator checks syntax without a server. For schema validation, infer a sample shape locally, then check the real contract in your application or test suite.",
  },
  {
    question: "What is the most common copy-paste mistake?",
    answer:
      "Smart quotes from documents and messages. JSON requires straight double quotes around keys and string values; a trailing comma after the last array or object member is the next most common.",
  },
];

export default function ValidateJsonBeforeApiCallPage() {
  return (
    <GuideShell guide={guide} toc={TOC}>
      <ContentSection id="syntax" title="Syntax is a pre-flight check, not a contract">
        <p>
          A local parser can prove that a request body is syntactically valid before it leaves
          the browser. That is worth doing: a trailing comma or a smart quote turns into a 400
          response that says nothing about the cause.
        </p>
        <CodeBlock>{`{
  "customerId": "cus_1042",
  "amount": 1250,
  "currency": "USD",
}`}</CodeBlock>
        <p>
          The trailing comma after <InlineCode>{'"USD"'}</InlineCode> is enough to fail the entire
          request. Paste the body into the validator before blaming the server.
        </p>
      </ContentSection>

      <ContentSection id="types" title="Check types and IDs separately">
        <ProseList
          items={[
            "Numbers: ensure the API expects a number rather than a numeric string.",
            "Booleans: JSON uses true and false, not True, False or 1.",
            "Null versus missing: an explicit null and an absent key are different requests.",
            "Large IDs: keep identifiers such as 19-digit account numbers as strings.",
          ]}
        />
        <p>
          These are not syntax errors. A validator will accept them, and the server may still
          reject them. That distinction is why syntax and contract checks belong in separate
          steps.
        </p>
      </ContentSection>

      <ContentSection id="contract" title="Use a schema as the next layer">
        <p>
          A JSON Schema from a sample can show which keys were present, which values were null
          and where nested objects appeared. It is a starting point for a contract, not the
          contract itself: one example cannot tell you which fields are required in every case.
        </p>
        <p>
          The practical sequence is: validate syntax locally, infer a schema from a known-good
          sample, then encode the real rules in your tests and server validation.
        </p>
      </ContentSection>

      <ContentSection id="workflow" title="Before you send the request">
        <ProseList
          items={[
            "Paste the body into the JSON Validator and fix any parser error.",
            "Check the response of the JSON to Schema tool for missing or nullable fields.",
            "Confirm every identifier is still a string if it was a string in the API docs.",
            "Send the request only after those three checks pass.",
          ]}
        />
        <p>
          Start with the{" "}
          <Link href="/json-validator" className="text-blue-700 underline underline-offset-2">
            JSON Validator
          </Link>
          , then open the generated shape in the schema tool.
        </p>
      </ContentSection>

      <FaqSection items={FAQ} path={guide.href} />
    </GuideShell>
  );
}
