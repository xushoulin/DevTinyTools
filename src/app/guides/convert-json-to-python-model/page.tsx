import Link from "next/link";
import { CodeBlock, ContentSection, InlineCode, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { GuideShell } from "@/components/guide-shell";
import { getGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const SLUG = "convert-json-to-python-model";
const guide = getGuide(SLUG)!;

export const metadata = pageMetadata({
  title: guide.title,
  description: guide.description,
  path: guide.href,
});

const TOC = [
  { id: "pydantic-vs-dataclass", label: "Pydantic v2 vs dataclass" },
  { id: "keywords-and-aliases", label: "Keywords and camelCase keys" },
  { id: "optional-vs-nullable", label: "Optional vs nullable" },
  { id: "precision-and-order", label: "Field order and 64-bit ints" },
  { id: "faq", label: "FAQ" },
];

const COMPARISON_ROWS = [
  {
    feature: "Wire key aliases (orderId → order_id)",
    pydantic: "Field(alias=\"orderId\") + populate_by_name=True",
    dataclass: "Not built in; needs manual rename or # JSON comment",
  },
  {
    feature: "Runtime type validation",
    pydantic: "Validates and coerces on model_validate()",
    dataclass: "None — types are hints only at runtime",
  },
  {
    feature: "Third-party dependencies",
    pydantic: "Requires pydantic>=2",
    dataclass: "Zero — standard library only",
  },
  {
    feature: "Default field placement",
    pydantic: "Allowed in any order",
    dataclass: "Fields with = None must come after required fields",
  },
];

const FAQ = [
  {
    question: "Should I pick Pydantic v2 or a dataclass for an API client?",
    answer:
      "Pick Pydantic v2 whenever the JSON comes across a network boundary you do not control: it validates types on parse, handles Field(alias=...) for camelCase or keyword keys, and rejects missing required fields immediately. Pick a dataclass when the data stays inside your own codebase and you want zero third-party dependencies.",
  },
  {
    question: "Why does Field(alias=\"orderId\") break Order(order_id=1) without populate_by_name=True?",
    answer:
      "In Pydantic v2, an alias is exclusive by default: the model expects the wire name orderId during validation and ignores the Python name order_id. Adding model_config = ConfigDict(populate_by_name=True) tells Pydantic to accept both spellings, so tests and callers can construct models with Python names while JSON payloads keep working.",
  },
  {
    question: "What is the difference between Optional[str] and Optional[str] = None?",
    answer:
      "Optional[str] with no default says the key must be present in the JSON object even though its value can be null. Optional[str] = None says the key itself may be omitted from the payload. Collapsing both to = None lets missing required fields pass silently.",
  },
  {
    question: "Why did dataclass generation reorder my fields?",
    answer:
      "Python's @dataclass raises TypeError: non-default argument follows default argument at import time if a field with = None is declared before a required field without a default. Moving optional fields after required fields keeps the generated module importable.",
  },
  {
    question: "Can Python's int hold a 19-digit JSON ID without rounding?",
    answer:
      "Python integers have arbitrary precision, so int holds a 19-digit ID losslessly. The caveat is upstream: browser tools parse pasted JSON with JSON.parse, which rounds numbers above 2^53 - 1 into IEEE-754 doubles before inference runs. In APIs, large identifiers should always travel as strings.",
  },
];

export default function Page() {
  return (
    <GuideShell guide={guide} toc={TOC}>
      <ContentSection id="pydantic-vs-dataclass" title="Pydantic v2 vs dataclass">
        <p>
          Python gives you two practical ways to turn a JSON document into typed objects:
          Pydantic v2 (<InlineCode>BaseModel</InlineCode>) and the standard library&apos;s{" "}
          <InlineCode>@dataclass</InlineCode>. Both express the same fields, but they behave
          very differently the moment a real payload deviates from your sample.
        </p>
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full min-w-[600px] border-collapse text-left text-[13px]">
            <caption className="sr-only">
              Differences between Pydantic v2 and Python dataclasses for JSON models
            </caption>
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                <th scope="col" className="px-3 py-2 font-semibold">
                  Requirement
                </th>
                <th scope="col" className="px-3 py-2 font-semibold">
                  Pydantic v2
                </th>
                <th scope="col" className="px-3 py-2 font-semibold">
                  @dataclass
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 align-top">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="px-3 py-2.5 font-medium text-slate-900">{row.feature}</td>
                  <td className="px-3 py-2.5 text-slate-700">{row.pydantic}</td>
                  <td className="px-3 py-2.5 text-slate-600">{row.dataclass}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          If the document crosses an HTTP or queue boundary, Pydantic pays for itself on the
          first mismatched field. If you only need lightweight containers inside a script with
          no dependencies, a dataclass avoids adding a package.
        </p>
      </ContentSection>

      <ContentSection id="keywords-and-aliases" title="Keywords and camelCase keys">
        <p>
          JSON objects routinely use keys that are either camelCase (<InlineCode>orderId</InlineCode>)
          or reserved Python keywords (<InlineCode>class</InlineCode>,{" "}
          <InlineCode>from</InlineCode>, <InlineCode>import</InlineCode>). Writing{" "}
          <InlineCode>class: str</InlineCode> in a class body is a{" "}
          <InlineCode>SyntaxError</InlineCode>, and renaming a field to{" "}
          <InlineCode>order_id</InlineCode> without an alias makes the loader drop the incoming
          value silently.
        </p>
        <CodeBlock>{`# Input JSON
{"orderId": 42, "class": "express", "from": "warehouse-a"}

# Pydantic v2 output
class Order(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    order_id: int = Field(alias="orderId")
    class_: str = Field(alias="class")
    from_: str = Field(alias="from")`}</CodeBlock>
        <p>
          Appending a trailing underscore follows PEP 8, and pairing it with{" "}
          <InlineCode>Field(alias=...)</InlineCode> keeps deserialisation bound to the exact
          JSON wire key. Notice also that nested child classes must be declared{" "}
          <em>above</em> the parent model in Python when <InlineCode>from __future__ import annotations</InlineCode>{" "}
          is not used, because Pydantic evaluates annotations as the class body runs.
        </p>
      </ContentSection>

      <ContentSection id="optional-vs-nullable" title="Optional vs nullable: two different facts">
        <p>
          Single-sample generators conflate two situations that mean completely different
          things in a schema:
        </p>
        <ProseList
          items={[
            <>
              <strong className="font-medium text-slate-900">Always present, sometimes null.</strong>{" "}
              Every object has the key, and one record sets it to <InlineCode>null</InlineCode>.
              The type is <InlineCode>Optional[str]</InlineCode> with <em>no</em> default, so a
              missing key still fails validation.
            </>,
            <>
              <strong className="font-medium text-slate-900">Sometimes absent from the payload.</strong>{" "}
              Some array elements omit the key altogether. That becomes{" "}
              <InlineCode>Optional[str] = None</InlineCode>, allowing both absence and{" "}
              <InlineCode>null</InlineCode>.
            </>,
          ]}
        />
        <p>
          To tell the two apart, paste an array of several real responses into the{" "}
          <Link href="/json-to-python" className="text-blue-700 underline underline-offset-2">
            JSON to Python generator
          </Link>{" "}
          instead of a single object.
        </p>
      </ContentSection>

      <ContentSection id="precision-and-order" title="Dataclass field ordering and 64-bit ints">
        <p>
          In a <InlineCode>@dataclass</InlineCode>, declaring an optional field with{" "}
          <InlineCode>= None</InlineCode> before a required field raises{" "}
          <InlineCode>TypeError: non-default argument follows default argument</InlineCode> as
          soon as the module is imported. Required fields must therefore be sorted ahead of
          optional ones:
        </p>
        <CodeBlock>{`@dataclass
class Order:
    order_id: int
    class_: str
    note: Optional[str] = None  # moved after required fields`}</CodeBlock>
        <p>
          Finally, remember that Python&apos;s <InlineCode>int</InlineCode> is arbitrary
          precision, whereas JavaScript&apos;s <InlineCode>JSON.parse</InlineCode> uses IEEE-754
          doubles. If your JSON sends 19-digit IDs as bare numbers, see{" "}
          <Link
            href="/guides/why-json-numbers-lose-precision"
            className="text-blue-700 underline underline-offset-2"
          >
            why JSON numbers lose precision above 2^53
          </Link>{" "}
          before generating models in the browser.
        </p>
      </ContentSection>

      <FaqSection items={FAQ} path={guide.href} />
    </GuideShell>
  );
}
