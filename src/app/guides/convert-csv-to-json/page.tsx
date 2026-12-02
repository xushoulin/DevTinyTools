import Link from "next/link";
import { CodeBlock, ContentSection, InlineCode, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { GuideShell } from "@/components/guide-shell";
import { getGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const SLUG = "convert-csv-to-json";
const guide = getGuide(SLUG)!;

export const metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

const TOC = [
  { id: "delimiters-and-quotes", label: "Delimiters and quoted fields" },
  { id: "safe-type-inference", label: "Safe round-trip typing" },
  { id: "unflattening-headers", label: "Unflattening dotted headers" },
  { id: "dirty-rows", label: "Ragged rows and duplicate headers" },
  { id: "faq", label: "FAQ" },
];

const TYPING_RULES = [
  {
    cell: "42",
    naive: "42 (number)",
    safe: "42 (number)",
    reason: "String(Number(\"42\")) === \"42\" — exact round-trip.",
  },
  {
    cell: "19.50",
    naive: "19.5 (number)",
    safe: "\"19.50\" (string)",
    reason: "Number(\"19.50\") drops the trailing zero, corrupting formatted prices.",
  },
  {
    cell: "02134",
    naive: "2134 (number)",
    safe: "\"02134\" (string)",
    reason: "Leading zero is lost if parsed as a number; ZIP codes break.",
  },
  {
    cell: "9007199254740993",
    naive: "9007199254740992 (rounded)",
    safe: "\"9007199254740993\" (string)",
    reason: "Exceeds Number.MAX_SAFE_INTEGER (2^53 - 1); keeps exact digits as text.",
  },
  {
    cell: "(empty cell)",
    naive: "\"\" (empty string)",
    safe: "null",
    reason: "Matches JSON → CSV where null exports as an empty cell.",
  },
  {
    cell: "true / TRUE",
    naive: "both → true",
    safe: "true → true, TRUE → \"TRUE\"",
    reason: "Lowercase true/false are JSON booleans; uppercase words often mean spreadsheet text.",
  },
];

const FAQ = [
  {
    question: "Why does my European CSV export fail to split columns?",
    answer:
      "In locales where the comma is the decimal separator, Excel exports CSVs separated by semicolons (;) rather than commas. A parser that counts delimiters outside quoted strings detects whether commas, semicolons or tabs separate the columns automatically.",
  },
  {
    question: "Why did 19.50 and 02134 stay strings in the JSON output?",
    answer:
      "Because JSON has no representation for a number with trailing decimal zeros or leading integer zeros. Converting a cell to a number only when String(Number(cell)) equals the exact original text keeps prices, ZIP codes and 19-digit IDs intact.",
  },
  {
    question: "How do dotted column headers like user.name work?",
    answer:
      "When header unflattening is enabled, user.name and user.role combine back into {\"user\":{\"name\":...,\"role\":...}}, reversing the flattening used when exporting JSON to CSV.",
  },
  {
    question: "What happens if two columns have the same header name?",
    answer:
      "JSON object keys must be unique, or the second column overwrites the first. Renaming duplicates with a numeric suffix (id, id_2) preserves every cell without silent data loss.",
  },
  {
    question: "Is my CSV uploaded when I convert it?",
    answer:
      "No. Parsing, delimiter detection and type inference run entirely inside the browser tab via FileReader and JavaScript, so customer exports never leave your machine.",
  },
];

export default function Page() {
  return (
    <GuideShell guide={guide} toc={TOC}>
      <ContentSection id="delimiters-and-quotes" title="Delimiters, quotes and embedded newlines">
        <p>
          RFC 4180 defines CSV cleanly, yet real exports still trip naive{" "}
          <InlineCode>line.split(&quot;,&quot;)</InlineCode> scripts in three places: commas
          inside quoted fields, doubled quotes (<InlineCode>&quot;&quot;</InlineCode>), and
          literal line breaks inside a single cell. Adding European semicolon exports and TSV
          files makes blind splitting even worse.
        </p>
        <p>
          A proper parser scans character by character, tracks whether it is inside quotes, and
          counts candidate delimiters (<InlineCode>,</InlineCode>, <InlineCode>;</InlineCode>,{" "}
          <InlineCode>\t</InlineCode>) only <em>outside</em> quoted text. If a quote is never
          closed, it should fail loudly with a row number instead of swallowing the rest of the
          file into one giant string.
        </p>
      </ContentSection>

      <ContentSection id="safe-type-inference" title="Safe round-trip typing: convert only what stays exact">
        <p>
          CSV has no types: every cell arrives as text. Naive converters parse anything that
          matches <InlineCode>/^\d+$/</InlineCode> into a number, silently losing trailing
          zeros, leading zeros and the last digits of 64-bit IDs. The safe rule is simple:
          convert a cell to a JSON number only if{" "}
          <InlineCode>String(Number(cell)) === cell</InlineCode>.
        </p>
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
            <caption className="sr-only">
              Comparison of naive vs round-trip-safe CSV to JSON type inference
            </caption>
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                <th scope="col" className="px-3 py-2 font-semibold">
                  CSV cell
                </th>
                <th scope="col" className="px-3 py-2 font-semibold">
                  Naive converter
                </th>
                <th scope="col" className="px-3 py-2 font-semibold">
                  Round-trip rule
                </th>
                <th scope="col" className="px-3 py-2 font-semibold">
                  Why
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 align-top">
              {TYPING_RULES.map((row) => (
                <tr key={row.cell}>
                  <td className="px-3 py-2.5 font-mono text-[12px] text-slate-900">{row.cell}</td>
                  <td className="px-3 py-2.5 font-mono text-[12px] text-slate-600">{row.naive}</td>
                  <td className="px-3 py-2.5 font-mono text-[12px] text-slate-800">{row.safe}</td>
                  <td className="px-3 py-2.5 text-slate-600">{row.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ContentSection>

      <ContentSection id="unflattening-headers" title="Unflattening dotted headers into nested objects">
        <p>
          Spreadsheets created from JSON often flatten nested objects into dotted headers such
          as <InlineCode>user.name</InlineCode> and <InlineCode>user.role</InlineCode>. Reversing
          that structure turns each row back into the nested object an API expects:
        </p>
        <CodeBlock>{`# CSV input
id,user.name,user.role
1,"A, B",admin

# JSON output (with unflattening enabled)
[
  {
    "id": 1,
    "user": {
      "name": "A, B",
      "role": "admin"
    }
  }
]`}</CodeBlock>
        <p>
          You can inspect both directions side by side using the{" "}
          <Link href="/csv-to-json" className="text-blue-700 underline underline-offset-2">
            CSV to JSON converter
          </Link>{" "}
          and its companion{" "}
          <Link href="/json-to-csv" className="text-blue-700 underline underline-offset-2">
            JSON to CSV converter
          </Link>
          .
        </p>
      </ContentSection>

      <ContentSection id="dirty-rows" title="Handling ragged rows and duplicate headers">
        <ProseList
          items={[
            <>
              <strong className="font-medium text-slate-900">Short or long rows.</strong>{" "}
              Hand-edited spreadsheets often drop trailing empty cells or add stray values past
              the last header. Pad missing cells with <InlineCode>null</InlineCode>, drop
              headerless extras, and surface a visible warning rather than failing silently.
            </>,
            <>
              <strong className="font-medium text-slate-900">Duplicate column names.</strong>{" "}
              Two columns both named <InlineCode>id</InlineCode> would collide in a JSON object;
              renaming the second to <InlineCode>id_2</InlineCode> preserves both columns.
            </>,
            <>
              <strong className="font-medium text-slate-900">Empty headers.</strong>{" "}
              Trailing commas in a header row create blank column names, which can be labelled{" "}
              <InlineCode>column1</InlineCode>, <InlineCode>column2</InlineCode> instead of
              producing <InlineCode>&quot;&quot;</InlineCode> keys.
            </>,
          ]}
        />
      </ContentSection>

      <FaqSection items={FAQ} path={guide.href} />
    </GuideShell>
  );
}
