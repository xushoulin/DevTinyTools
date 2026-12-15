import Link from "next/link";
import { CodeBlock, ContentSection, InlineCode, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { GuideShell } from "@/components/guide-shell";
import { ToolCtaRow } from "@/components/tool-cta-row";
import { getGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const SLUG = "requests-exceptions-jsondecodeerror";
const guide = getGuide(SLUG)!;

export const metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

const TOC = [
  { id: "what", label: "What happened" },
  { id: "response", label: "Inspect the response" },
  { id: "causes", label: "Common causes" },
  { id: "fix", label: "Fix the call" },
  { id: "faq", label: "FAQ" },
];

const FAQ = [
  {
    question: "Is requests.exceptions.JSONDecodeError different from json.JSONDecodeError?",
    answer:
      "Requests raises its own exception when response.json() cannot parse the body. It wraps the underlying parser failure and keeps the response available, which is why you should inspect response.text before changing the code.",
  },
  {
    question: "Can a 200 status code still cause this?",
    answer:
      "Yes. Status codes describe the HTTP exchange, not the body format. A login page, WAF challenge or SPA fallback can be returned with HTTP 200 and a text/html content type.",
  },
  {
    question: "Does response.json() consume the body?",
    answer:
      "Yes for most normal use. Calling response.json() twice, or reading response.text after it, can produce confusing results. Save the text once if you need both inspection and parsing.",
  },
  {
    question: "Why does it work with curl but not in Requests?",
    answer:
      "The URL, headers, cookies, redirects or user agent often differ. Compare the final URL and the first bytes of the body in both clients. A redirect to sign-in is a common cause.",
  },
  {
    question: "Should I catch the exception and return an empty object?",
    answer:
      "Only if an empty object is a meaningful fallback in your program. Usually it hides a broken request. Log the status, content type and a short prefix of the body, then handle the failure explicitly.",
  },
];

export default function RequestsJsonDecodeErrorPage() {
  return (
    <GuideShell guide={guide} toc={TOC}>
      <ContentSection id="what" title="What happened">
        <p>
          <InlineCode>requests.exceptions.JSONDecodeError</InlineCode> means{" "}
          <InlineCode>response.json()</InlineCode> tried to parse the response body and a strict
          JSON parser rejected it. The exception is about the body, not about your Python object
          or your network connection.
        </p>
        <CodeBlock>{`import requests

response = requests.get(url)
try:
    data = response.json()
except requests.exceptions.JSONDecodeError:
    print(response.status_code, response.headers.get("content-type"))
    print(repr(response.text[:40]))`}</CodeBlock>
      </ContentSection>

      <ContentSection id="response" title="Inspect the response before parsing it">
        <ProseList
          items={[
            "Check response.status_code and response.url after redirects.",
            "Check Content-Type: application/json is expected, not text/html.",
            "Print a short prefix with repr() so BOMs and hidden characters are visible.",
            "Print the length; an empty body cannot be decoded.",
          ]}
        />
        <p>
          If the body is HTML, the fix is the request path, authentication or proxy. If it is a
          truncated JSON document, the fix is the upstream service or pagination logic. If it is
          almost JSON, use the{" "}
          <Link href="/api-response-inspector" className="text-blue-700 underline underline-offset-2">
            API Response Inspector
          </Link>{" "}
          to classify it locally.
        </p>
      </ContentSection>

      <ContentSection id="causes" title="Common causes">
        <ProseList
          items={[
            <>
              <strong className="font-medium text-slate-900">Redirect to sign-in.</strong> The final
              response is an HTML page even though the original URL looked like an API endpoint.
            </>,
            <>
              <strong className="font-medium text-slate-900">Empty or consumed body.</strong> The
              server returned no payload, or code read the body before calling response.json().
            </>,
            <>
              <strong className="font-medium text-slate-900">Wrong endpoint.</strong> A frontend
              route returned index.html for an unknown path.
            </>,
            <>
              <strong className="font-medium text-slate-900">Proxy or WAF challenge.</strong> A
              bot-protection page was returned before the API response.
            </>,
          ]}
        />
      </ContentSection>

      <ContentSection id="fix" title="Fix the call, not the exception handler">
        <p>
          Set the expected headers, follow redirects deliberately, and fail loudly when the
          content type is wrong. Once the body really is JSON, validate it with the{" "}
          <Link href="/json-validator" className="text-blue-700 underline underline-offset-2">
            JSON Validator
          </Link>{" "}
          or inspect its structure with the{" "}
          <Link href="/json-viewer" className="text-blue-700 underline underline-offset-2">
            JSON Viewer
          </Link>
          .
        </p>
        <ToolCtaRow
          guide={SLUG}
          tools={[
            { href: "/json-validator", label: "Validate JSON", primary: true },
            { href: "/json-viewer", label: "View JSON" },
            { href: "/api-response-inspector", label: "Inspect response" },
          ]}
        />
      </ContentSection>

      <FaqSection items={FAQ} path={guide.href} />
    </GuideShell>
  );
}
