import Link from "next/link";
import { CodeBlock, ContentSection, InlineCode, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { GuideShell } from "@/components/guide-shell";
import { getGuide } from "@/lib/guides";
import { BYTES_CASES, PYTHON_VERSIONS } from "@/lib/python-decode";
import { pageMetadata } from "@/lib/metadata";

const SLUG = "bytes-encoding-json";
const guide = getGuide(SLUG)!;

export const metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

const FAQ = [
  {
    question: "Why does the same file parse as bytes but fail as text?",
    answer:
      "Python's bytes path looks at the first bytes and detects the encoding. A UTF-8 BOM is consumed, and a UTF-16 BOM selects the right codec, before the JSON parser ever sees a character. A decoded string has already crossed that boundary: the BOM is U+FEFF sitting where a value should be.",
  },
  {
    question: "Is a BOM allowed in JSON?",
    answer:
      "RFC 8259 says implementations must not add one, and parsers may ignore it rather than treat it as an error. That latitude is why implementations differ. The practical rule is to read bytes and let the decoder decide, or strip U+FEFF before handing a string to a strict parser.",
  },
  {
    question: "Why did my except json.JSONDecodeError not catch it?",
    answer:
      "Because invalid UTF-8 raises UnicodeDecodeError, which is a different exception and does not inherit from JSONDecodeError. Hand json.loads bytes or a file opened in binary mode and the decoder runs first; catch both exception types if the input can come from an unknown source.",
  },
  {
    question: "Should I just use encoding='utf-8-sig'?",
    answer:
      "For a text file that may carry a BOM, yes: utf-8-sig removes the marker. For a response whose encoding is unknown, read bytes and let a detector choose. The distinction matters because a UTF-16 file opened as utf-8-sig produces NUL characters between every ASCII byte, not the document you expected.",
  },
];

export default function Page() {
  return (
    <GuideShell guide={guide}>
      <ContentSection id="two-failures" title="Two failures called invalid JSON">
        <p>
          A decoder turns bytes into a string. A parser turns that string into a value. They
          raise different exceptions, but logs usually collapse both into “invalid JSON”. That
          is why a payload that looks fine in an editor can fail in one service and pass in
          another: the two services hand different types to the parser.
        </p>
        <CodeBlock>{`value = json.loads(response.content)             # bytes
value = json.loads(response.content.decode())    # str
# same bytes, two different failure modes`}</CodeBlock>
        <p>
          The measurements below were produced by{" "}
          <InlineCode>scripts/measure-python-json.py</InlineCode> under CPython{" "}
          {PYTHON_VERSIONS[PYTHON_VERSIONS.length - 1]}. The script is in the public
          repository, so each row can be reproduced with one command.
        </p>
      </ContentSection>

      <ContentSection id="the-cases" title="Four inputs, measured">
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
            <caption className="sr-only">
              How Python handles the same JSON document as bytes and as text
            </caption>
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                <th scope="col" className="px-3 py-2 font-semibold">Input</th>
                <th scope="col" className="px-3 py-2 font-semibold">Call</th>
                <th scope="col" className="px-3 py-2 font-semibold">Outcome</th>
                <th scope="col" className="px-3 py-2 font-semibold">Why</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 align-top">
              {BYTES_CASES.map((row) => (
                <tr key={row.label}>
                  <td className="px-3 py-2.5 font-medium text-slate-900">{row.label}</td>
                  <td className="px-3 py-2.5 font-mono text-[12px] text-slate-800">{row.value}</td>
                  <td className="px-3 py-2.5 font-mono text-[12px] text-slate-800">{row.outcome}</td>
                  <td className="px-3 py-2.5 text-slate-600">{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Read the first two rows together. The file is identical; only the type handed to{" "}
          <InlineCode>json.loads</InlineCode> changed. One path removes the BOM as part of
          decoding, the other leaves it in the string where the parser expects{" "}
          <InlineCode>{"{"}</InlineCode>, <InlineCode>[</InlineCode>, a quote, a digit,{" "}
          <InlineCode>true</InlineCode>, <InlineCode>false</InlineCode> or{" "}
          <InlineCode>null</InlineCode>.
        </p>
      </ContentSection>

      <ContentSection id="utf16" title="UTF-16 is not double-width ASCII">
        <p>
          A UTF-16 encoded <InlineCode>{"{\"a\":1}"}</InlineCode> begins with a byte-order mark.
          Hand those bytes to <InlineCode>json.loads</InlineCode> and Python selects the codec,
          decodes the document and parses it. Hand the same bytes to a parser that assumes
          UTF-8 and each ASCII character arrives followed by a NUL byte, which no JSON parser
          accepts as whitespace.
        </p>
        <CodeBlock>{`raw = '{"a":1}'.encode('utf-16')
json.loads(raw)                      # accepted
json.loads(raw.decode('utf-8'))      # UnicodeDecodeError
json.loads(raw.decode('utf-16'))     # accepted`}</CodeBlock>
        <p>
          The lesson is not that UTF-16 is common. It is that the encoding decision belongs to
          the byte layer, and a string that has already been decoded cannot tell you which
          codec was used.
        </p>
      </ContentSection>

      <ContentSection id="handling" title="Handle it in order">
        <ProseList
          items={[
            <>
              <strong className="font-medium text-slate-900">Keep the bytes.</strong> Read the
              response body as bytes and let the decoder inspect the BOM. Do not decode early
              “just to see what it says”.
            </>,
            <>
              <strong className="font-medium text-slate-900">Catch both exceptions.</strong>{" "}
              <InlineCode>UnicodeDecodeError</InlineCode> happens before parsing;{" "}
              <InlineCode>JSONDecodeError</InlineCode> happens inside it.
            </>,
            <>
              <strong className="font-medium text-slate-900">Print the first bytes.</strong>{" "}
              <InlineCode>repr(body[:40])</InlineCode> separates an empty body, an HTML page,
              a BOM and a UTF-16 payload faster than any error message.
            </>,
            <>
              <strong className="font-medium text-slate-900">Validate before upload.</strong>{" "}
              The{" "}
              <Link href="/json-validator" className="text-blue-700 underline underline-offset-2">
                browser validator
              </Link>{" "}
              reports the exact character where parsing stopped, without sending the document
              anywhere.
            </>,
          ]}
        />
      </ContentSection>

      <FaqSection items={FAQ} path={guide.href} />
    </GuideShell>
  );
}
