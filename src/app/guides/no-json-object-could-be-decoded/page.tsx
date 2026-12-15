import Link from "next/link";
import { CodeBlock, ContentSection, InlineCode, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { GuideShell } from "@/components/guide-shell";
import { ToolCtaRow } from "@/components/tool-cta-row";
import { getGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const SLUG = "no-json-object-could-be-decoded";
const guide = getGuide(SLUG)!;

export const metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

const TOC = [
  { id: "message", label: "What it means" },
  { id: "causes", label: "Four causes" },
  { id: "checks", label: "Check in order" },
  { id: "fix", label: "Fix and verify" },
  { id: "faq", label: "FAQ" },
];

const FAQ = [
  {
    question: "Is this a Python 2 error?",
    answer:
      "Often, yes. Modern CPython usually says “Expecting value: line 1 column 1 (char 0)”. Older Python and some simplejson builds say “No JSON object could be decoded”. Both point to the same parser state: the first character was not a valid beginning of a JSON value.",
  },
  {
    question: "Why do I get this from an HTTP response?",
    answer:
      "The response body was probably empty, HTML, or plain text. Check the status code, Content-Type and the first twenty characters before calling json.loads. A 200 response can still return a login page.",
  },
  {
    question: "Can I fix it by adding quotes or braces?",
    answer:
      "Only if the document is actually malformed JSON. If the body is HTML or empty, adding braces invents data. Inspect the source first; repair only mechanical faults that are visible in the text.",
  },
  {
    question: "Does this error mean the JSON object is missing?",
    answer:
      "It means the parser could not decode a top-level JSON value. That value could have been an object, array, string or number. The word object in the message is historical wording, not proof that you sent the wrong shape.",
  },
  {
    question: "How do I verify the fix?",
    answer:
      "Run a strict parser on the final text. In the browser, paste it into the JSON Validator or JSON Viewer; in Python, call json.loads and require no exception. A fix that still needs a permissive parser is not fixed.",
  },
];

export default function NoJsonObjectCouldBeDecodedPage() {
  return (
    <GuideShell guide={guide} toc={TOC}>
      <ContentSection id="message" title="What the message means">
        <p>
          <InlineCode>No JSON object could be decoded</InlineCode> is an older Python-family
          message for a failure at the very start of parsing. The parser did not find a value it
          could read, so it stopped before it could inspect keys, commas or nesting.
        </p>
        <CodeBlock>{`>>> import json
>>> json.loads("")
JSONDecodeError: Expecting value: line 1 column 1 (char 0)`}</CodeBlock>
        <p>
          Newer CPython uses the second wording. The cause is the same: the first byte did not
          begin a JSON value.
        </p>
      </ContentSection>

      <ContentSection id="causes" title="Four common causes">
        <ProseList
          items={[
            <>
              <strong className="font-medium text-slate-900">Empty body.</strong> A 204 response,
              a failed fetch, or a body that was already consumed gives the parser zero bytes.
            </>,
            <>
              <strong className="font-medium text-slate-900">HTML instead of JSON.</strong> A login
              page, proxy challenge or SPA fallback starts with <InlineCode>{"<"}</InlineCode>.
            </>,
            <>
              <strong className="font-medium text-slate-900">Assignment or surrounding prose.</strong>{" "}
              <InlineCode>{"data = {...}"}</InlineCode> is JavaScript or Python syntax, not a JSON
              document.
            </>,
            <>
              <strong className="font-medium text-slate-900">A BOM or encoding mismatch.</strong>{" "}
              A byte-order mark or Latin-1 bytes can fail before the first visible character is
              read.
            </>,
          ]}
        />
      </ContentSection>

      <ContentSection id="checks" title="Check in this order">
        <CodeBlock>{`body = response.text
print(response.status_code)
print(response.headers.get("content-type"))
print(repr(body[:40]))
print(len(body))`}</CodeBlock>
        <ProseList
          items={[
            "If length is 0, fix the request or the response handling; there is no JSON to decode.",
            "If the first characters are <html or <!doctype, fix the URL, authentication or proxy path.",
            "If the text begins with a variable assignment, extract only the JSON value.",
            "If the text looks like JSON but still fails, paste it into the validator to see the parser position.",
          ]}
        />
      </ContentSection>

      <ContentSection id="fix" title="Fix only what the evidence supports">
        <p>
          For an empty body or an HTML response, the fix belongs in the request layer. For a
          copied assignment, remove only the presentation around the document. For mechanical
          JSON faults, use a repair workflow that reports every change and finishes with a
          strict parse.
        </p>
        <p>
          Open the{" "}
          <Link href="/api-response-inspector" className="text-blue-700 underline underline-offset-2">
            API Response Inspector
          </Link>{" "}
          to check whether the body is JSON at all, or the{" "}
          <Link href="/json-repair" className="text-blue-700 underline underline-offset-2">
            JSON Repair
          </Link>{" "}
          tool if the document is genuinely malformed.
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
