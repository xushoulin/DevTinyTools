/**
 * Guide registry.
 *
 * Same idea as `tools.ts`: navigation, the index page, the sitemap and the
 * "more guides" list all read from here, so a new guide cannot exist on disk
 * while being invisible everywhere else.
 *
 * Slugs are also the file name under `src/app/guides/<slug>/page.tsx`. There is
 * no dynamic route, because each guide is a hand-written page with its own
 * structure — a catch-all route would only add a lookup layer.
 */

export interface GuideDefinition {
  /** Last path segment; the page lives at `src/app/guides/<slug>/page.tsx`. */
  slug: string;
  /** Root-relative URL. */
  href: string;
  /** H1 and card title. */
  title: string;
  /** Short label for tight navigation contexts. */
  shortTitle: string;
  /** Meta description, kept under ~155 characters. */
  description: string;
  /** One or two sentences shown on the index card. */
  summary: string;
  /** Opening paragraph, rendered under the H1. */
  lede: string;
  /** ISO date, used for display and structured data. */
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  topic: GuideTopic;
  /** The tool this guide is about, linked at the top and bottom. */
  relatedTool: { href: string; name: string };
  /**
   * Curated cross-links: two or three slugs that answer the next question a
   * reader of this page actually has. Deliberately hand-picked rather than
   * "everything else", because a flat list of links on every page tells search
   * engines nothing about which pages belong together.
   */
  related: string[];
}

/** Every topic a guide may declare. Kept as data so the tests can assert on it. */
export const GUIDE_TOPICS = [
  "Errors",
  "Numbers",
  "Payload size",
  "Diffing",
  "Syntax",
  "Converting",
  "Typing",
  "Basics",
] as const;

export type GuideTopic = (typeof GUIDE_TOPICS)[number];

export const GUIDES: GuideDefinition[] = [
  {
    slug: "json-error-messages-explained",
    href: "/guides/json-error-messages-explained",
    title: "JSON parse error: messages, causes and fixes",
    shortTitle: "Parse errors",
    description:
      "Fix a JSON parse error by matching the exact message: unexpected token, end of input, expected property name or empty document, with a local validator.",
    summary:
      "Seven real parser messages with the input that produces them, what the parser is complaining about, and the fix for each — including why some errors arrive with no line number at all.",
    lede:
      "A JSON parse error tells you where a strict parser stopped, not what to change. Match the exact message — unexpected token, end of input, expected property name or empty document — to its cause, then fix the data locally instead of guessing.",
    publishedAt: "2026-10-22",
    updatedAt: "2026-10-29",
    readingMinutes: 8,
    topic: "Errors",
    relatedTool: { href: "/json-viewer", name: "JSON Viewer" },
    related: [
      "json5-trailing-commas-and-comments",
      "json-unexpected-token-at-position-0",
      "repair-llm-json-output",
    ],
  },
  {
    slug: "why-json-numbers-lose-precision",
    href: "/guides/why-json-numbers-lose-precision",
    title: "Why JSON numbers lose precision above 2^53",
    shortTitle: "Number precision",
    description:
      "Integers above 2^53, reordered keys and silently dropped duplicates: what a JSON.parse round trip really does, and how to keep big IDs intact.",
    summary:
      "Formatting JSON is supposed to be lossless. For large integers, numeric-looking keys and duplicate members it is not. Here is exactly what changes and how to stop it.",
    lede:
      "You paste a payload, press Format, and an ID ends in a different digit. Nothing was corrupted — the document passed through JavaScript, where numbers are doubles and object keys have an order of their own. Knowing which transformations are unavoidable changes how you handle IDs, diffs and signatures.",
    publishedAt: "2026-10-22",
    updatedAt: "2026-10-29",
    readingMinutes: 9,
    topic: "Numbers",
    relatedTool: { href: "/json-formatter", name: "JSON Formatter" },
    related: [
      "how-to-compare-two-json-files",
      "convert-json-to-go-struct",
      "convert-json-to-csv",
    ],
  },
  {
    slug: "json-minify-vs-gzip",
    href: "/guides/json-minify-vs-gzip",
    title: "Does minifying JSON beat gzip and brotli?",
    shortTitle: "Minify vs gzip",
    description:
      "Minifying a 216 KB JSON file removes 43.7% of its bytes, yet only saves about 5% once gzip or brotli runs. Here is when each step is worth it.",
    summary:
      "Measured on a real 216 KB document: minification cuts 43.7% of the raw bytes, but only 10.8% after gzip and 4.9% after brotli. When the effort pays off — and when it does not.",
    lede:
      "Minifying JSON looks like an obvious win: fewer bytes, faster transfer. Then you measure it behind a real HTTP stack and the saving mostly disappears. These are the measurements, and the cases where the raw-byte reduction still matters.",
    publishedAt: "2026-10-22",
    updatedAt: "2026-12-02",
    readingMinutes: 7,
    topic: "Payload size",
    relatedTool: { href: "/json-minifier", name: "JSON Minifier" },
    related: [
      "how-to-compare-two-json-files",
      "json-error-messages-explained",
      "convert-json-to-yaml",
    ],
  },
  {
    slug: "json-unexpected-token-at-position-0",
    href: "/guides/json-unexpected-token-at-position-0",
    title: "Unexpected token '<' in JSON at position 0",
    shortTitle: "Position 0",
    description:
      "Your API returned HTML, not JSON. The messages behind an SPA fallback, a 404 page, a proxy error and a byte-order mark — and how to see the body.",
    summary:
      "Position 0 means the first character was not a brace, a bracket or a quote. That is almost never a broken document — it is the wrong document: an error page, a single-page-app fallback or a login redirect.",
    lede:
      "A parser that fails at position 0 read nothing at all. Whatever arrived is not slightly malformed JSON; it is a different document entirely, and the message names only the character it tripped over. Here is how to find out what really came back, and why a 200 response is the worst case.",
    publishedAt: "2026-10-29",
    readingMinutes: 8,
    topic: "Errors",
    relatedTool: { href: "/json-validator", name: "JSON Validator" },
    related: [
      "json-unexpected-end-of-json-input",
      "json-decode-error",
      "json5-trailing-commas-and-comments",
    ],
  },
  {
    slug: "json-unexpected-end-of-json-input",
    href: "/guides/json-unexpected-end-of-json-input",
    title: "Unexpected end of JSON input: what it means",
    shortTitle: "End of input",
    description:
      "Six truncated inputs, three engines: only three produce this message. What the parser state tells you, and why an empty response body is the usual cause.",
    summary:
      "The message describes the parser's state, not the document. Three other kinds of truncation produce completely different sentences, and the most common real cause is a body of length zero rather than missing bytes.",
    lede:
      "This error fires when the input ends at a point where a value was still due. Everything else people assume about it — that the JSON was cut off, that bytes are missing from the end — describes only three of six truncations, and none of the cases that actually get reported.",
    publishedAt: "2026-11-02",
    readingMinutes: 8,
    topic: "Errors",
    relatedTool: { href: "/json-validator", name: "JSON Validator" },
    related: [
      "json-unexpected-token-at-position-0",
      "json-decode-error",
      "json-error-messages-explained",
    ],
  },
  {
    slug: "json-decode-error",
    href: "/guides/json-decode-error",
    title: "JSONDecodeError: line 1 column 1 fix",
    shortTitle: "JSONDecodeError",
    description:
      "Fix requests.exceptions.JSONDecodeError and Expecting value: line 1 column 1 (char 0) by checking empty bodies, HTML responses and encoding.",
    summary:
      "Four unrelated problems collapse into one position-zero message, while V8 names the offending character in each case. The trailing comma wording also changed in 3.13, column included.",
    lede:
      "requests.exceptions.JSONDecodeError often means the parser found nothing it could read as a value at the first character. The same sentence appears for an empty body, an HTML page and a document with one bad comma; the first bytes separate them.",
    publishedAt: "2026-11-03",
    updatedAt: "2026-11-30",
    readingMinutes: 9,
    topic: "Errors",
    relatedTool: { href: "/json-validator", name: "JSON Validator" },
    related: [
      "json-unexpected-end-of-json-input",
      "json-unexpected-token-at-position-0",
      "json5-trailing-commas-and-comments",
    ],
  },
  {
    slug: "how-to-compare-two-json-files",
    href: "/guides/how-to-compare-two-json-files",
    title: "Compare two JSON files, ignoring key order",
    shortTitle: "Comparing files",
    description:
      "Text diffs break on formatting and key order. What a structural comparison should report, why array order is a choice, and the difference parsing cannot see.",
    summary:
      "Two documents can be identical and still fail a text diff, or differ by one digit and pass a structural one. Both failures come from the same place: the comparison is done on the wrong representation.",
    lede:
      "Reformatting a file rewrites every line, a map serialised by another language reorders every key, and parsing turns 16-digit IDs into doubles. A useful comparison has to decide what counts as a difference before it looks at one.",
    publishedAt: "2026-10-29",
    readingMinutes: 9,
    topic: "Diffing",
    relatedTool: { href: "/json-diff", name: "JSON Diff" },
    related: [
      "why-json-numbers-lose-precision",
      "json-minify-vs-gzip",
      "json5-trailing-commas-and-comments",
    ],
  },
  {
    slug: "json5-trailing-commas-and-comments",
    href: "/guides/json5-trailing-commas-and-comments",
    title: "Trailing commas and comments: why JSON5 fails",
    shortTitle: "JSON5 vs JSON",
    description:
      "The exact messages for trailing commas, comments, single quotes and unquoted keys, which files legitimately allow them, and how to convert without hand-editing.",
    summary:
      "Four dialects share the name JSON and only one of them is JSON. What JSONC and JSON5 add, which config files allow what, and the messages you get when they reach a strict parser.",
    lede:
      "The file came from a configuration editor that accepts comments, or from a console that printed a JavaScript object, or from a colleague who writes JSON5 without knowing it has a name. A strict parser accepts none of it, and its complaints are easy to misread.",
    publishedAt: "2026-10-29",
    readingMinutes: 8,
    topic: "Syntax",
    relatedTool: { href: "/json-validator", name: "JSON Validator" },
    related: [
      "json-error-messages-explained",
      "json-decode-error",
      "repair-llm-json-output",
    ],
  },
  {
    slug: "convert-json-to-csv",
    href: "/guides/convert-json-to-csv",
    title: "Converting JSON to CSV: common breakages",
    shortTitle: "JSON to CSV",
    description:
      "CSV has no types and no nesting. The IDs Excel silently rounds, the leading zeros it eats, and the quoting rules a naive converter misses.",
    summary:
      "A conversion that opens fine can still be wrong: 19-digit IDs rounded by Excel, ZIP codes losing their leading zero, nested objects flattened past recognition. Each failure has a specific cause and a specific fix.",
    lede:
      "JSON and CSV look interchangeable because both are text, but they model data completely differently: one has types and nesting, the other has neither. Most conversion bugs are not converter bugs at all — they are the two formats disagreeing about what a value is.",
    publishedAt: "2026-11-12",
    updatedAt: "2026-12-02",
    readingMinutes: 8,
    topic: "Converting",
    relatedTool: { href: "/json-to-csv", name: "JSON to CSV" },
    related: [
      "convert-csv-to-json",
      "why-json-numbers-lose-precision",
      "generate-typescript-types-from-json",
    ],
  },
  {
    slug: "generate-typescript-types-from-json",
    href: "/guides/generate-typescript-types-from-json",
    title: "JSON to TypeScript: a sample is not a schema",
    shortTitle: "Typing JSON",
    description:
      "A generated interface is only as good as the sample behind it. What merging two responses changes, and the five things no generator can decide for you.",
    summary:
      "One response produces a clean interface that compiles. The next omits a field and it crashes. The gap between those two outcomes is decided by how many samples the generator saw — and by four questions it cannot answer alone.",
    lede:
      "Generating TypeScript from JSON feels like a solved problem until the second response arrives with a field missing. The interface did not change; the data did. This guide is about the gap between a type that compiles and a type that is true, and how to tell which one you have.",
    publishedAt: "2026-11-13",
    updatedAt: "2026-11-30",
    readingMinutes: 9,
    topic: "Typing",
    relatedTool: { href: "/json-to-typescript", name: "JSON to TypeScript" },
    related: [
      "json-schema-from-a-sample",
      "convert-json-to-go-struct",
      "why-json-numbers-lose-precision",
    ],
  },
  {
    slug: "json-schema-from-a-sample",
    href: "/guides/json-schema-from-a-sample",
    title: "JSON Schema from a sample: what it can prove",
    shortTitle: "Generating JSON Schema",
    description:
      "What a JSON Schema generator infers from a sample — required keys, widened numbers, null unions — and the four constraints only you can add.",
    summary:
      "A generated schema reflects its sample, not your contract. See the real 2020-12 output, the six decisions a generator makes, and the four constraints it cannot infer.",
    lede:
      "Paste two responses and a schema generator writes a document that looks authoritative: required keys, typed fields, nested definitions. Every line is a fact about the sample you gave it, not a promise about the endpoint. Knowing which lines were observed and which were widened is what separates a schema that validates tomorrow's data from one that rejects it.",
    publishedAt: "2026-11-19",
    readingMinutes: 10,
    topic: "Typing",
    relatedTool: { href: "/json-to-schema", name: "JSON to Schema" },
    related: [
      "generate-typescript-types-from-json",
      "why-json-numbers-lose-precision",
      "convert-json-to-go-struct",
    ],
  },
  {
    slug: "convert-json-to-go-struct",
    href: "/guides/convert-json-to-go-struct",
    title: "JSON to Go structs: what the tags cannot say",
    shortTitle: "Typing Go",
    description:
      "Why every number crosses encoding/json as a float64, what omitempty really skips, and the tag forms that separate absent keys from null ones.",
    summary:
      "A generated struct compiles and unmarshals the sample, then quietly returns zero values for keys that were never sent. The three places JSON and Go disagree hard enough to lose data — numbers, absence, names — and the tags that encode each decision.",
    lede:
      "A struct generated from a JSON sample looks finished until the endpoint sends a record that omits a field. Nothing errors; the field just holds a zero value that means nothing. This guide is about the three places where JSON and Go disagree hard enough to lose data, and the tags that let you decide, per field, what “not there” means.",
    publishedAt: "2026-11-13",
    readingMinutes: 9,
    topic: "Typing",
    relatedTool: { href: "/json-to-go", name: "JSON to Go" },
    related: [
      "generate-typescript-types-from-json",
      "why-json-numbers-lose-precision",
      "convert-json-to-csv",
    ],
  },
  {
    slug: "convert-json-to-java-pojo",
    href: "/guides/convert-json-to-java-pojo",
    title: "JSON to Java POJOs: primitive or boxed",
    shortTitle: "Typing Java",
    description:
      "Primitive int hides a missing key behind 0. What Jackson does with null and absent values, why nested classes must be static, and when a record beats a POJO.",
    summary:
      "A generated POJO with int and double fields compiles, binds the sample and then answers 0 where the document said nothing. What Jackson actually does with null, absent and zero — and the four declarations that keep them apart.",
    lede:
      "Java has no way to write “this key was not sent” in an int, and Jackson will not complain: it fills the primitive with 0 and moves on. That single decision, made per field and invisible in the sample, is the difference between a model that reports the document and one that invents values for it.",
    publishedAt: "2026-11-13",
    updatedAt: "2026-11-30",
    readingMinutes: 9,
    topic: "Typing",
    relatedTool: { href: "/json-to-java", name: "JSON to Java" },
    related: [
      "convert-json-to-go-struct",
      "convert-json-to-csharp-class",
      "generate-typescript-types-from-json",
    ],
  },
  {
    slug: "repair-llm-json-output",
    href: "/guides/repair-llm-json-output",
    title: "Why LLM JSON output breaks and how to fix it",
    shortTitle: "Repair LLM output",
    description:
      "Six real parser messages behind assistant-generated JSON, why repair order matters, and the faults a repair tool should refuse to guess at.",
    summary:
      "Code fences, Python booleans, single quotes and truncated tails: the six failures that make model output fail a strict parse, and the mechanical fixes for each.",
    lede:
      "An assistant writes JSON the way it writes prose — with a fence, a preamble and the occasional Python value. None of that is valid JSON, but all of it can be reversed without changing the data. Here is what the parser actually complains about, and the order a safe repair has to follow.",
    publishedAt: "2026-11-18",
    updatedAt: "2026-12-02",
    readingMinutes: 9,
    topic: "Errors",
    relatedTool: { href: "/json-repair", name: "JSON Repair" },
    related: [
      "json-error-messages-explained",
      "json5-trailing-commas-and-comments",
      "json-unexpected-end-of-json-input",
    ],
  },
  {
    slug: "convert-json-to-csharp-class",
    href: "/guides/convert-json-to-csharp-class",
    title: "JSON to C#: nullable, CS8618 and JsonElement",
    shortTitle: "Typing C#",
    description:
      "Why a required property needs a default, what string? promises, and why a mixed-type field becomes a JsonElement that dies with its document.",
    summary:
      "System.Text.Json binds by exact spelling, fills missing keys with whatever the initialiser said, and turns an object-typed property into a JsonElement whose lifetime is shorter than the object that holds it. The three places a generated class file is wrong by default.",
    lede:
      "A generated C# class compiles under #nullable enable and binds the sample response, which makes it look finished. What it does not tell you is that a missing key leaves an initialised default in place, that a mixed-type field is a view into a document someone else may dispose, and that required means something the compiler can enforce if you ask it to.",
    publishedAt: "2026-11-13",
    updatedAt: "2026-11-30",
    readingMinutes: 9,
    topic: "Typing",
    relatedTool: { href: "/json-to-csharp", name: "JSON to C#" },
    related: [
      "convert-json-to-java-pojo",
      "generate-typescript-types-from-json",
      "convert-json-to-go-struct",
    ],
  },
  {
    slug: "json-escape-sequences",
    href: "/guides/json-escape-sequences",
    title: "JSON escape sequences: what parsers accept",
    shortTitle: "Escape sequences",
    description:
      "Seven escape sequences run through Node, Python and Ruby. Three accept a short hex escape and only one rejects a braced emoji. Here are the exact results.",
    summary:
      "The same backslash sequence is accepted by one parser, rejected by another and silently changed by a third. A measured table of what actually happens when JSON meets an escape it does not define.",
    lede:
      "Escape sequences look like a corner of JSON nobody argues about until a payload crosses languages. A string that parses in Ruby can fail in Node; a lone surrogate survives one parser and stops another. These are the results of running the same seven inputs through three real implementations, not a reading of the specification.",
    publishedAt: "2026-11-30",
    readingMinutes: 9,
    topic: "Syntax",
    relatedTool: { href: "/json-escape", name: "JSON Escape" },
    related: [
      "bytes-encoding-json",
      "json-error-messages-explained",
      "json5-trailing-commas-and-comments",
    ],
  },
  {
    slug: "bytes-encoding-json",
    href: "/guides/bytes-encoding-json",
    title: "BOM and UTF-16: when valid JSON fails",
    shortTitle: "Bytes vs text",
    description:
      "A UTF-8 BOM, a UTF-16 payload and a Latin-1 byte: the same document parses or crashes depending on whether you hand Python bytes or text.",
    summary:
      "A BOM is invisible in an editor and decisive in a parser. Handed bytes it is detected and removed; handed a decoded string it is a character where a value should be. Here is what four real inputs do.",
    lede:
      "The phrase “invalid JSON” hides two different failures: the bytes never decoded, or the decoded text never parsed. Python separates them into two exceptions, but only if you feed it the right type. This guide walks through four inputs measured on CPython 3.13 and shows which layer rejects each one.",
    publishedAt: "2026-11-30",
    readingMinutes: 8,
    topic: "Errors",
    relatedTool: { href: "/json-validator", name: "JSON Validator" },
    related: [
      "json-escape-sequences",
      "json-decode-error",
      "json-unexpected-token-at-position-0",
    ],
  },
  {
    slug: "convert-json-to-python-model",
    href: "/guides/convert-json-to-python-model",
    title: "JSON to Python: Pydantic v2 vs dataclass",
    shortTitle: "Typing Python",
    description:
      "Pydantic v2 BaseModel vs dataclasses for JSON: keyword aliases like class_ and from_, Optional[T] vs = None, and field ordering rules.",
    summary:
      "JSON keys like class and from crash Python syntax, while putting Optional[str] = None above a required field breaks @dataclass at import time. Here are the exact rules for Pydantic v2 and dataclasses.",
    lede:
      "A Python model generated from a single JSON response looks clean until the API sends a keyword key like class or omits a field. Between Pydantic v2 and stdlib dataclasses, four small decisions decide whether your model loads production payloads or raises on import.",
    publishedAt: "2026-12-02",
    readingMinutes: 9,
    topic: "Typing",
    relatedTool: { href: "/json-to-python", name: "JSON to Python" },
    related: [
      "json-decode-error",
      "generate-typescript-types-from-json",
      "convert-json-to-go-struct",
    ],
  },
  {
    slug: "convert-json-to-yaml",
    href: "/guides/convert-json-to-yaml",
    title: "JSON to YAML: typing traps in YAML 1.2",
    shortTitle: "JSON to YAML",
    description:
      "Avoid the YAML 1.1 Norway problem, unquoted version numbers like 1.20, lost comments and multi-document streams when converting JSON and YAML.",
    summary:
      "Every JSON document is valid YAML 1.2, yet converting back and forth quietly turns NO into false, 1.20 into 1.2 and 02134 into an integer in older parsers. Here is what YAML 1.2 fixes and what still needs quotes.",
    lede:
      "JSON and YAML share the same underlying data model, but their readers disagree about unquoted scalars. Knowing which strings look like booleans, octal numbers or floats to a YAML parser is what keeps configuration files from changing value between environments.",
    publishedAt: "2026-12-02",
    readingMinutes: 8,
    topic: "Converting",
    relatedTool: { href: "/json-to-yaml", name: "JSON to YAML" },
    related: [
      "json5-trailing-commas-and-comments",
      "why-json-numbers-lose-precision",
      "convert-json-to-python-model",
    ],
  },
  {
    slug: "convert-csv-to-json",
    href: "/guides/convert-csv-to-json",
    title: "CSV to JSON: delimiters, types and quotes",
    shortTitle: "CSV to JSON",
    description:
      "Convert CSV to JSON without breaking 19.50 prices, 02134 ZIP codes or European semicolon exports. Safe round-trip typing and dotted headers.",
    summary:
      "Turning CSV into JSON is mostly deciding which cells stay strings. Converting 19.50 to a number drops the trailing zero and converting 02134 breaks ZIP codes — unless only round-trippable numbers convert.",
    lede:
      "CSV stores every cell as text, while JSON distinguishes strings, numbers, booleans and null. A clean CSV-to-JSON conversion does not guess types aggressively; it converts only the values that round-trip byte for byte, and leaves ambiguous text alone.",
    publishedAt: "2026-12-02",
    readingMinutes: 8,
    topic: "Converting",
    relatedTool: { href: "/csv-to-json", name: "CSV to JSON" },
    related: [
      "convert-json-to-csv",
      "why-json-numbers-lose-precision",
      "json-error-messages-explained",
    ],
  },
  {
    slug: "inspect-api-response-safely",
    href: "/guides/inspect-api-response-safely",
    title: "How to inspect an API response safely",
    shortTitle: "Inspect API response",
    description:
      "A practical checklist for API responses: confirm the content type, spot an HTML login page, parse the body locally and read the structure before you trust it.",
    summary:
      "Before you debug a field, check whether the body is actually JSON. This guide covers the three failures that look like API bugs but are usually content-type, auth or truncation problems.",
    lede:
      "An API response can fail in three very different ways: it can be valid JSON with the wrong data, a valid JSON error object, or not JSON at all. Treating all three as parsing problems wastes time. A short inspection routine separates them before you touch application code.",
    publishedAt: "2026-12-10",
    readingMinutes: 6,
    topic: "Errors",
    relatedTool: { href: "/json-viewer", name: "JSON Viewer" },
    related: ["validate-json-before-api-call", "debug-broken-ai-json-response", "what-is-a-json-file"],
  },
  {
    slug: "validate-json-before-api-call",
    href: "/guides/validate-json-before-api-call",
    title: "Validate JSON before an API call",
    shortTitle: "Validate before API call",
    description:
      "Validate a JSON request body locally before sending it: syntax, required fields, types, big integers and the mistakes a text editor can silently introduce.",
    summary:
      "Most rejected API requests are not server bugs. They are trailing commas, copied smart quotes, rounded IDs or a number where the API expected a string. This is the pre-flight check that catches them.",
    lede:
      "A client-side syntax check cannot prove that a payload is semantically correct, but it can prove that the server will receive a well-formed JSON document. Catching that difference before a request leaves the browser turns a confusing 400 into a one-line fix.",
    publishedAt: "2026-12-10",
    readingMinutes: 5,
    topic: "Syntax",
    relatedTool: { href: "/json-validator", name: "JSON Validator" },
    related: ["inspect-api-response-safely", "debug-broken-ai-json-response", "json-schema-from-a-sample"],
  },
  {
    slug: "debug-broken-ai-json-response",
    href: "/guides/debug-broken-ai-json-response",
    title: "Debug broken JSON from an AI model",
    shortTitle: "Debug AI JSON",
    description:
      "Diagnose model output that is almost JSON: markdown fences, prose before the object, Python literals, comments and responses cut off before the final brace.",
    summary:
      "When a model returns almost-valid JSON, the safest fix is mechanical. Identify the packaging fault, apply only the rewrite it needs, then require a strict parse before using the result.",
    lede:
      "Model output is not a database record. It is text written for a reader, so it often arrives with a fence, a sentence of commentary or a closing brace that never appeared. The fix is not to trust a looser parser; it is to remove presentation and verify the document strictly.",
    publishedAt: "2026-12-10",
    readingMinutes: 7,
    topic: "Errors",
    relatedTool: { href: "/json-repair", name: "JSON Repair" },
    related: ["inspect-api-response-safely", "validate-json-before-api-call", "repair-llm-json-output"],
  },
  {
    slug: "what-is-a-json-file",
    href: "/guides/what-is-a-json-file",
    title: "What is a JSON file?",
    shortTitle: "What is JSON",
    description:
      "Learn what a JSON file is, which value types it can contain, why .json alone is not proof of validity and how JSON differs from JavaScript objects and JSONL.",
    summary:
      "A plain-language introduction to JSON files: one top-level value, five value types, strict double quotes and why JSONL is a different format.",
    lede:
      "A JSON file looks simple until a parser rejects it. Knowing the format's small grammar — one value, five value types and no comments — makes most errors obvious before you open a debugging tool.",
    publishedAt: "2026-12-14",
    readingMinutes: 5,
    topic: "Basics",
    relatedTool: { href: "/json-viewer", name: "JSON Viewer" },
    related: ["inspect-api-response-safely", "json-error-messages-explained", "json-schema-from-a-sample"],
  },
  {
    slug: "no-json-object-could-be-decoded",
    href: "/guides/no-json-object-could-be-decoded",
    title: "No JSON Object Could Be Decoded",
    shortTitle: "Could not decode",
    description:
      "Fix “No JSON object could be decoded”: empty bodies, HTML responses, copied assignments and Python version wording, with a local triage workflow.",
    summary:
      "An older Python-family parse error usually means the first byte was not JSON. This guide separates empty bodies, HTML pages, copied assignments and encoding problems.",
    lede:
      "The message sounds like a broken object, but it usually means parsing never reached an object at all. Reading the first bytes and the response status separates the four causes faster than editing braces at random.",
    publishedAt: "2026-12-14",
    readingMinutes: 6,
    topic: "Errors",
    relatedTool: { href: "/json-validator", name: "JSON Validator" },
    related: ["json-parse-error", "json-decode-error", "json-error-messages-explained"],
  },
  {
    slug: "requests-exceptions-jsondecodeerror",
    href: "/guides/requests-exceptions-jsondecodeerror",
    title: "requests JSONDecodeError: Causes and Fix",
    shortTitle: "Requests JSON error",
    description:
      "Diagnose requests.exceptions.JSONDecodeError by checking status, redirects, Content-Type, the first body bytes and whether response.json() was called twice.",
    summary:
      "Requests raises this when response.json() receives a body that is not JSON. The exception points to the response layer, so inspect the body before touching the parser.",
    lede:
      "A 200 status code does not guarantee a JSON body. Login redirects, proxies, SPA fallbacks and consumed response bodies all produce the same exception, and each needs a different fix.",
    publishedAt: "2026-12-14",
    readingMinutes: 6,
    topic: "Errors",
    relatedTool: { href: "/json-validator", name: "JSON Validator" },
    related: ["json-parse-error", "json-decode-error", "inspect-api-response-safely"],
  },
  {
    slug: "json-parse-error",
    href: "/guides/json-parse-error",
    title: "JSON Parse Error: Common Causes and Fixes",
    shortTitle: "JSON parse error",
    description:
      "Triage a JSON parse error by message: position 0, unexpected end, missing property name or expecting value. Includes a local fix workflow.",
    summary:
      "A parse error says where a parser stopped, not what the data meant. Match the message to the cause, inspect the first bytes, then repair only mechanical syntax faults.",
    lede:
      "Most people fix the wrong thing because the message is treated as a complete diagnosis. The text before the error and the exact wording tell you whether the body is HTML, truncated or merely missing a comma.",
    publishedAt: "2026-12-14",
    readingMinutes: 7,
    topic: "Errors",
    relatedTool: { href: "/json-repair", name: "JSON Repair" },
    related: ["no-json-object-could-be-decoded", "requests-exceptions-jsondecodeerror", "json-error-messages-explained"],
  },
];

export function getGuide(slug: string): GuideDefinition | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}

/** Guides tied to a tool page. */
export function guidesForTool(toolHref: string): GuideDefinition[] {
  return GUIDES.filter((guide) => guide.relatedTool.href === toolHref);
}

/** Guides other than the current one, for the "more guides" list. */
export function otherGuides(slug: string, exclude: string[] = []): GuideDefinition[] {
  const skip = new Set([slug, ...exclude]);
  return GUIDES.filter((guide) => !skip.has(guide.slug));
}

/**
 * Resolve a guide's curated cross-links, in the order they were declared.
 * Slugs that do not resolve are dropped rather than rendered as dead links —
 * the registry test asserts there are none.
 */
export function relatedGuides(guide: GuideDefinition): GuideDefinition[] {
  return guide.related
    .map((slug) => getGuide(slug))
    .filter((item): item is GuideDefinition => item !== undefined);
}

/** "2026-10-22" → "October 22, 2026", without pulling in a date library. */
export function formatGuideDate(iso: string): string {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day || month < 1 || month > 12) return iso;

  return `${months[month - 1]} ${day}, ${year}`;
}
