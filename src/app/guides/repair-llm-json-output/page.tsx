import Link from "next/link";
import { CodeBlock, ContentSection, InlineCode, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { GuideShell } from "@/components/guide-shell";
import { getGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const SLUG = "repair-llm-json-output";
const guide = getGuide(SLUG)!;

export const metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

const TOC = [
  { id: "two-grammars", label: "Two grammars" },
  { id: "messages", label: "Six real failures" },
  { id: "repair-order", label: "Repair order" },
  { id: "example", label: "Worked example" },
  { id: "boundaries", label: "What not to repair" },
  { id: "prevention", label: "Preventing broken output" },
  { id: "faq", label: "FAQ" },
];

const FAQ = [
  {
    question: "How do I strip ```json markdown fences safely?",
    answer:
      "Match an outer fence and ignore text outside the outermost braces or brackets rather than stripping every backtick globally, because a string field inside the JSON might itself contain code snippets.",
  },
  {
    question: "Can a repair tool recover missing fields from a truncated LLM response?",
    answer:
      "No. Closing unmatched quotes, brackets and braces makes the partial response parseable so your code can inspect what arrived, but tokens after the cutoff were never generated.",
  },
  {
    question: "Why does replacing True or single quotes with regex corrupt valid data?",
    answer:
      "A global regex edits inside double-quoted strings too, turning \"True story\" into \"true story\" or breaking apostrophes like \"don't\". Repair must track string state character by character.",
  },
  {
    question: "Is structured output / JSON mode better than post-hoc repair?",
    answer:
      "Yes when your model provider supports schema-constrained decoding, because it prevents syntax faults at generation time. Repair remains useful for legacy prompts, pasted chat logs, and external transcripts.",
  },
  {
    question: "Does JSON Repair send my assistant output to a server?",
    answer:
      "No. All extraction, mechanical rewriting and final strict JSON.parse verification run locally inside your browser tab.",
  },
];

/** Verbatim V8 messages, captured with the local Node build on 18 November 2026. */
const FAILURES = [
  {
    input: `{"name": "Ada",}`,
    message: `Expected double-quoted property name in JSON at position 15 (line 1 column 16)`,
    cause: "A trailing comma. The parser expected another key after the comma and reached the closing brace instead.",
    fix: "Remove the comma before } or ] .",
  },
  {
    input: `{name: "Ada"}`,
    message: `Expected property name or '}' in JSON at position 1 (line 1 column 2)`,
    cause: "An unquoted key. JavaScript object literals allow it; JSON does not.",
    fix: "Wrap the key in double quotes.",
  },
  {
    input: `{"ok": True}`,
    message: `Unexpected token 'T', "{"ok": True}" is not valid JSON`,
    cause: "A Python boolean. JSON spells it true, in lower case.",
    fix: "Map True, False and None to true, false and null.",
  },
  {
    input: `{"name": "Ada"`,
    message: `Unexpected end of JSON input`,
    cause: "The object was never closed — the usual shape of a response cut off at a token limit.",
    fix: "Close the open object, but treat the result as partial.",
  },
  {
    input: `{"text": "line one\nline two"}`,
    message: `Bad control character in string literal in JSON at position 18 (line 1 column 19)`,
    cause: "A literal newline inside a string. JSON requires it to be escaped as \\n.",
    fix: "Replace the raw control character with its escape sequence.",
  },
  {
    input: `{"items": [1,2,]}`,
    message: `Unexpected token ']', "{"items": [1,2,]}" is not valid JSON`,
    cause: "A trailing comma in an array, reported without a position by newer V8 builds.",
    fix: "Remove the comma before ] .",
  },
];

export default function RepairLlmJsonOutputPage() {
  return (
    <GuideShell guide={guide} toc={TOC}>
      <ContentSection id="two-grammars" title="Prose habits meet a strict grammar">
        <p>
          An assistant writes JSON the way a person writes it in a chat message: a fence
          around the block, a sentence before it, single quotes borrowed from Python, and a
          closing brace that sometimes never arrives. JSON is not a loose notation. RFC 8259
          allows exactly one top-level value, double-quoted names, and nothing after the last
          member. Nearly every failure below is a habit from another language leaking through.
        </p>
        <p>
          The useful part is that these faults are mechanical. None of them needs a model to
          fix, and none of them changes the data if the rewrite is done carefully. That is why
          a repair tool can list every edit it made instead of quietly handing back a cleaned
          string.
        </p>
      </ContentSection>

      <ContentSection id="messages" title="Six real failures, and what each one means">
        <p>
          These messages came from parsing the input shown beside them with the local Node
          build on 18 November 2026. Chrome uses the same V8 engine, so you will usually see
          identical wording. The wording is not part of any specification — Firefox and Safari
          stop at the same character but phrase it differently.
        </p>
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[720px] border-collapse text-left text-[13px]">
            <caption className="sr-only">
              Real parser messages for six common faults in assistant-generated JSON
            </caption>
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                <th scope="col" className="px-3 py-2 font-semibold">Input</th>
                <th scope="col" className="px-3 py-2 font-semibold">V8 message</th>
                <th scope="col" className="px-3 py-2 font-semibold">Cause and fix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 align-top">
              {FAILURES.map((row) => (
                <tr key={row.input}>
                  <td className="px-3 py-2.5 font-mono text-[11px] text-slate-800">
                    <code className="whitespace-pre-wrap break-all">{row.input}</code>
                  </td>
                  <td className="px-3 py-2.5 font-mono text-[11px] leading-relaxed text-slate-700">
                    {row.message}
                  </td>
                  <td className="px-3 py-2.5 text-slate-600">
                    {row.cause} <span className="font-medium text-slate-800">{row.fix}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500">
          Note the fourth row: a truncated object produces a message about the end of the
          input, not about a specific character. That is because the parser reached the end
          while still expecting a value or a closing brace.
        </p>
      </ContentSection>

      <ContentSection id="repair-order" title="Why repair order matters">
        <p>
          A naive repair runs a list of substitutions over the whole string. That breaks on
          data: replacing <InlineCode>True</InlineCode> everywhere turns the harmless string
          <InlineCode>{"{\"note\":\"True story\"}"}</InlineCode> into{" "}
          <InlineCode>{"{\"note\":\"true story\"}"}</InlineCode>, silently changing what the
          document says. A repair that is safe has to know where strings are.
        </p>
        <ProseList
          items={[
            <>
              <strong className="font-medium text-slate-900">Extract the document first.</strong>{" "}
              A code fence and surrounding prose sit outside the JSON and can be removed
              without reading inside it.
            </>,
            <>
              <strong className="font-medium text-slate-900">Scan with string state.</strong>{" "}
              Track whether each character is inside a double-quoted string, a single-quoted
              string or neither. Structural fixes apply only outside strings; escapes and
              quote normalisation apply inside them.
            </>,
            <>
              <strong className="font-medium text-slate-900">Close what is actually open.</strong>{" "}
              Keep a stack of braces and brackets. A truncated document gets exactly the
              closers its stack is missing — no more.
            </>,
            <>
              <strong className="font-medium text-slate-900">Validate at the end.</strong>{" "}
              Run a strict <InlineCode>JSON.parse</InlineCode> on the result. If it still
              fails, show it as unrepaired rather than as a usable answer.
            </>,
          ]}
        />
        <p>
          The last step is the one that makes the rest defensible. A repair tool that always
          returns something can never tell you when it failed. One that requires a strict
          parse can promise that whatever it shows will work downstream.
        </p>
      </ContentSection>

      <ContentSection id="example" title="A worked example">
        <p>Start with a response that collects five common faults in one block:</p>
        <CodeBlock>{`\`\`\`json
{
  // parsed from a model
  name: 'Ada',
  active: True,
  skills: ['typescript', 'react',],
  score: NaN
}`}</CodeBlock>
        <p>After extraction, scanning and a strict parse, the document is:</p>
        <CodeBlock>{`{
  "name": "Ada",
  "active": true,
  "skills": ["typescript", "react"],
  "score": null
}`}</CodeBlock>
        <p>
          Each value is unchanged in meaning. The fence and comment are gone, two keys and two
          strings gained the quotes JSON requires, <InlineCode>True</InlineCode> became{" "}
          <InlineCode>true</InlineCode>, the trailing comma went away, and{" "}
          <InlineCode>NaN</InlineCode> — which JSON cannot express — became{" "}
          <InlineCode>null</InlineCode>.{" "}
          <Link
            href="/json-repair"
            className="text-blue-700 underline underline-offset-2"
          >
            Run it yourself
          </Link>{" "}
          to see the per-change report.
        </p>
      </ContentSection>

      <ContentSection id="boundaries" title="What repair should not do">
        <p>
          Some inputs look like the kind of thing a repair tool should fix, but changing them
          would change the data. It is better to refuse these than to guess.
        </p>
        <ProseList
          items={[
            <>
              <strong className="font-medium text-slate-900">NDJSON and JSONL.</strong> Several
              objects on separate lines are a stream, not one document. Joining them into an
              array invents a structure the source did not have.
            </>,
            <>
              <strong className="font-medium text-slate-900">Duplicate keys.</strong> When one
              object has the same name twice, a parser keeps one value and discards the other.
              A repair tool has no basis for choosing which one you meant.
            </>,
            <>
              <strong className="font-medium text-slate-900">Ambiguous numbers.</strong>{" "}
              <InlineCode>0x1F</InlineCode>, <InlineCode>.5</InlineCode> and{" "}
              <InlineCode>+1</InlineCode> are invalid in JSON but have obvious decimal forms.
              They are still left alone, because a repair that guesses is a repair that can
              be wrong.
            </>,
            <>
              <strong className="font-medium text-slate-900">Missing fields.</strong> Closing a
              truncated object makes it parseable, not complete. The fields after the cut were
              never generated and cannot be recovered from the text.
            </>,
          ]}
        />
      </ContentSection>

      <ContentSection id="prevention" title="Getting a model to emit clean JSON in the first place">
        <p>
          Repair is a fallback. The better path is to ask for a single JSON value with no fence,
          no preamble and no commentary, and to keep the response short enough that it cannot
          be cut off. Where the provider supports a structured-output mode, use it: the model is
          constrained to a schema and cannot emit a trailing comma or an unquoted key.
        </p>
        <p>
          Even then, validate the result. A constrained decoder guarantees the shape, not the
          truth of the values, and a business rule such as “end date after start date” still
          has to be checked by your own code.
        </p>
      </ContentSection>

      <FaqSection items={FAQ} path={guide.href} />
    </GuideShell>
  );
}
