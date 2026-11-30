import Link from "next/link";
import { CodeBlock, ContentSection, InlineCode, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { GuideShell } from "@/components/guide-shell";
import { getGuide } from "@/lib/guides";
import {
  ENCODING_CASES,
  ENCODING_SIZE,
  ESCAPE_CASES,
  ESCAPE_VERSIONS,
} from "@/lib/json-references";
import { pageMetadata } from "@/lib/metadata";

const SLUG = "json-escape-sequences";
const guide = getGuide(SLUG)!;

export const metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

const FAQ = [
  {
    question: "Is \\x41 valid JSON?",
    answer:
      "No. JSON defines \\u followed by four hex digits, plus a short list of one-character escapes. Node and Python both reject \\x41 with a bad-escape message. Ruby's JSON parser accepts it and produces the literal letter x41, so a payload that works in one service can fail in another.",
  },
  {
    question: "Why does a lone surrogate survive in Node but fail in Ruby?",
    answer:
      "Node keeps the code unit exactly as written, because JSON.stringify and JSON.parse operate on JavaScript strings. Ruby's parser checks that surrogate pairs are complete and rejects the half pair. The bytes on the wire are the same; the parsers apply different post-conditions.",
  },
  {
    question: "Does Python always escape non-ASCII characters?",
    answer:
      "json.dumps does by default, with ensure_ascii=True. The strings café, an emoji and 用户 become \\u00e9, a surrogate pair and three \\u escapes. Pass ensure_ascii=False and the output keeps the characters, which is smaller in UTF-8 but no longer ASCII-only.",
  },
  {
    question: "Which escape should I use for a forward slash?",
    answer:
      "Either. \\/ is legal JSON and produces the same character as a bare slash. Some serializers emit it to avoid closing a script tag in embedded HTML. It never changes the parsed value, only the bytes in the document.",
  },
];

export default function Page() {
  return (
    <GuideShell guide={guide}>
      <ContentSection id="the-cases" title="Seven sequences, three parsers">
        <p>
          Each cell below is the literal output of feeding the sequence to{" "}
          <InlineCode>JSON.parse</InlineCode> in {ESCAPE_VERSIONS.node},{" "}
          <InlineCode>json.loads</InlineCode> in {ESCAPE_VERSIONS.python}, or{" "}
          <InlineCode>JSON.parse</InlineCode> in {ESCAPE_VERSIONS.ruby}. Nothing here is
          inferred from documentation.
        </p>
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
            <caption className="sr-only">
              How Node, Python and Ruby handle seven JSON escape sequences
            </caption>
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                <th scope="col" className="px-3 py-2 font-semibold">Sequence</th>
                <th scope="col" className="px-3 py-2 font-semibold">Intent</th>
                <th scope="col" className="px-3 py-2 font-semibold">Node</th>
                <th scope="col" className="px-3 py-2 font-semibold">Python</th>
                <th scope="col" className="px-3 py-2 font-semibold">Ruby</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 align-top">
              {ESCAPE_CASES.map((row) => (
                <tr key={row.sequence}>
                  <td className="px-3 py-2.5 font-mono text-[12px] text-slate-800">
                    {row.sequence}
                  </td>
                  <td className="px-3 py-2.5 text-slate-600">{row.intent}</td>
                  <td className="px-3 py-2.5 text-slate-600">{row.node}</td>
                  <td className="px-3 py-2.5 text-slate-600">{row.python}</td>
                  <td className="px-3 py-2.5 text-slate-600">{row.ruby}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Three patterns stand out. A JavaScript-style short escape is rejected by two parsers
          and accepted by the third. A braced emoji is rejected everywhere, because JSON has no
          braced form. A forward slash is accepted everywhere, escaped or not.
        </p>
      </ContentSection>

      <ContentSection id="surrogates" title="The surrogate split">
        <p>
          A Unicode code point above U+FFFF is written in JSON as two surrogate escapes: a
          high half and a low half. If only the high half arrives, Node and Python keep it as a
          lone code unit while Ruby refuses the string. That difference is not a typo in one
          implementation; it is a decision about whether a parsed string must be well-formed
          Unicode.
        </p>
        <CodeBlock>{`JSON.parse('"\\\\ud800"')   // accepted in Node
json.loads('"\\\\ud800"')   # accepted in CPython
JSON.parse('"\\\\ud800"')   # incomplete surrogate pair in Ruby`}</CodeBlock>
        <p>
          If a payload crosses that boundary, the symptom looks like a transport bug: one
          service parses the body and another rejects the identical bytes. The{" "}
          <Link href="/json-escape" className="text-blue-700 underline underline-offset-2">
            escape tool
          </Link>{" "}
          shows which sequences are legal before the document leaves your machine.
        </p>
      </ContentSection>

      <ContentSection id="encoding" title="What the serializer writes">
        <p>
          Parsing is only half the story. A serializer decides whether to keep a character as
          UTF-8 or write it as an escape. The four cells below are the actual output of handing
          one character to each serializer with default arguments.
        </p>
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
            <caption className="sr-only">Serializer output for four characters</caption>
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                <th scope="col" className="px-3 py-2 font-semibold">Character</th>
                <th scope="col" className="px-3 py-2 font-semibold">Node</th>
                <th scope="col" className="px-3 py-2 font-semibold">Python</th>
                <th scope="col" className="px-3 py-2 font-semibold">Ruby</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 align-top">
              {ENCODING_CASES.map((row) => (
                <tr key={row.label}>
                  <td className="px-3 py-2.5 text-slate-800">
                    {row.label} <span className="font-mono text-[12px] text-slate-500">{row.character}</span>
                  </td>
                  <td className="px-3 py-2.5 font-mono text-[12px] text-slate-800">{row.node}</td>
                  <td className="px-3 py-2.5 font-mono text-[12px] text-slate-800">{row.python}</td>
                  <td className="px-3 py-2.5 font-mono text-[12px] text-slate-800">{row.ruby}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          On the sample string <InlineCode>{ENCODING_SIZE.sample}</InlineCode>, Python&apos;s
          default output is {ENCODING_SIZE.escapedChars} characters and{" "}
          {ENCODING_SIZE.escapedBytes} bytes. With <InlineCode>ensure_ascii=False</InlineCode>{" "}
          it is {ENCODING_SIZE.rawChars} characters and {ENCODING_SIZE.rawBytes} bytes. The
          escaped form is portable through ASCII-only channels; the raw form is almost three
          times smaller.
        </p>
      </ContentSection>

      <ContentSection id="rules" title="Practical rules">
        <ProseList
          items={[
            <>
              <strong className="font-medium text-slate-900">Write \\uXXXX, not \\xXX.</strong>{" "}
              It is the only general escape for characters outside the short list.
            </>,
            <>
              <strong className="font-medium text-slate-900">Keep surrogate pairs together.</strong>{" "}
              A single high half is not a character, even if one parser tolerates it.
            </>,
            <>
              <strong className="font-medium text-slate-900">A bare slash is fine.</strong>{" "}
              Escape it only when embedding JSON inside a script tag where{" "}
              <InlineCode>&lt;/script&gt;</InlineCode> would end the element.
            </>,
            <>
              <strong className="font-medium text-slate-900">Pick one serializer policy.</strong>{" "}
              ASCII-only or raw UTF-8 is fine; mixing them makes byte-size comparisons
              meaningless.
            </>,
          ]}
        />
      </ContentSection>

      <FaqSection items={FAQ} path={guide.href} />
    </GuideShell>
  );
}
