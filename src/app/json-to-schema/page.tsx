import Link from "next/link";

import { AdSlot } from "@/components/ad-slot";
import { ContentSection, InlineCode, ProseList, StepList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { RelatedTools } from "@/components/related-tools";
import { ToolPageHeader } from "@/components/tool-page-header";
import { JsonToSchemaTool } from "@/components/tools/json-to-schema-tool";
import { WorkedExample } from "@/components/worked-example";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

const PATH = "/json-to-schema";

export const metadata = pageMetadata({
  title: "JSON Schema Generator from JSON Online",
  description:
    "Generate a JSON Schema from a JSON sample online for free. Draft 2020-12, required keys, nullable unions and nested $defs.",
  path: PATH,
});

const FAQ = [
  {
    question: "What is a JSON Schema, and why would I want one?",
    answer:
      "A JSON Schema is a document that describes the shape of other JSON documents: which keys exist, which are required, and what type each value is. Editors use it for autocomplete and inline validation, test suites use it to check that an API response did not drift, and form builders use it to render fields. Paste a sample response here and you get a starting schema you can tighten by hand.",
  },
  {
    question: "Which draft of JSON Schema does this generate?",
    answer:
      "Draft 2020-12, the current standard. You will see $schema set to the 2020-12 meta-schema URI and nested object shapes collected under $defs and referenced with $ref, which is the 2019-09-and-later spelling (older drafts called the same thing definitions). Any modern validator — Ajv, ajv-formats, Python's jsonschema, Zod's schema imports — reads it.",
  },
  {
    question: "How does it decide which keys are required?",
    answer:
      "By sampling, not guessing. Paste a single object and every key is required, because that is all the tool saw. Paste an array and the tool walks every element: a key present in all of them lands in required, a key missing from any of them stays optional. This is why an array of real responses produces a far more useful schema than one hand-picked example.",
  },
  {
    question: "Why is one field integer and another number?",
    answer:
      "Whole-number samples become integer; a single fractional value widens the same field to number. If one record has 4 and another has 19.5, the schema says number, because integer would reject the second record. Widening is the safe direction — a schema that is slightly too permissive still validates your data, while one that is too strict fails on the next response.",
  },
  {
    question: "What happens to a value that is a string in one record and null in another?",
    answer:
      "It becomes a union type: {\"type\": [\"string\", \"null\"]}. Unions made only of primitive types collapse into that compact type array. A union that involves an object cannot be written that way, so the tool uses anyOf instead — the only honest encoding of 'this is either an object or something else'.",
  },
  {
    question: "What does 'Reject unknown keys' change?",
    answer:
      "It toggles additionalProperties on every object. On (the default) writes additionalProperties: false, so a validator rejects any key the schema did not see in the sample — useful when you want drift to fail loudly. Off omits the keyword, so extra keys are accepted, which suits responses that gain fields over time. Neither changes the schema's required list.",
  },
  {
    question: "Does a generated schema describe my whole API?",
    answer:
      "No. It describes exactly the sample you pasted: a field absent from every record cannot be marked required, a money value is still just a number, and a date string carries no format rule. Treat the output as a correct skeleton, then add the four decisions a sample cannot make — which keys are required, which numbers are money, which strings are dates or emails, and which values are enums.",
  },
  {
    question: "Is my JSON uploaded anywhere?",
    answer:
      "No. Parsing, type inference and schema emission all run in this browser tab. There is no upload endpoint and nothing is stored, so a payload containing customer records or internal hostnames never leaves the machine. The page keeps working offline once it has loaded.",
  },
];

export default function JsonToSchemaPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <ToolPageHeader
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Tools", href: "/tools" },
            { label: "JSON to Schema" },
          ]}
          title="JSON to JSON Schema Generator"
          description="Paste a JSON sample and get a draft 2020-12 schema as you type. Required keys, integer vs number, nullable unions and nested $defs are inferred from every array element — all in your browser."
        />

        <div className="mt-6">
          <JsonToSchemaTool />
        </div>

        <div className="mt-10">
          <ContentSection id="worked-example" title="A worked example">
            <p>
              Sampling an array of objects widens{" "}
              <code className="font-mono text-[12px]">10</code> +{" "}
              <code className="font-mono text-[12px]">19.5</code> to{" "}
              <code className="font-mono text-[12px]">number</code> and collapses a string
              plus <code className="font-mono text-[12px]">null</code> into a compact type
              array.
            </p>
            <WorkedExample
              input={'[\n  {"id":1,"total":10,"note":"rush"},\n  {"id":2,"total":19.5,"note":null}\n]'}
              output={'{\n  "$schema": "https://json-schema.org/draft/2020-12/schema",\n  "title": "Order",\n  "type": "array",\n  "items": {\n    "$ref": "#/$defs/OrderItem"\n  },\n  "$defs": {\n    "OrderItem": {\n      "type": "object",\n      "properties": {\n        "id": { "type": "integer" },\n        "total": { "type": "number" },\n        "note": { "type": ["string", "null"] }\n      },\n      "required": ["id", "total", "note"],\n      "additionalProperties": false\n    }\n  }\n}'}
              takeaway="Every object key present in all sampled records lands in required; drop a key from one record and it becomes optional."
            />
          </ContentSection>
        </div>

        <AdSlot slot="toolBelow" />

        <div className="mt-12 space-y-10">
          <ContentSection id="how-to" title="How to generate a JSON Schema from a sample">
            <StepList
              steps={[
                {
                  title: "Paste one or many examples",
                  body: "A single object works, but an array of real responses is better: every element is sampled, so keys that only some records carry become optional instead of wrongly required.",
                },
                {
                  title: "Name the root and pick an indent",
                  body: "The schema title is used for the root object and for any nested type names. Two or four spaces controls the pretty-printed output.",
                },
                {
                  title: "Choose how strict to be",
                  body: "Reject unknown keys writes additionalProperties: false on every object, so a validator fails on fields the sample never showed. Turn it off for responses that gain fields over time.",
                },
                {
                  title: "Copy or download the .schema.json",
                  body: "The output is ready to drop into an editor setting, a CI validation step or a schema registry. Nothing was uploaded to get it.",
                },
              ]}
            />
          </ContentSection>

          <ContentSection id="inferred" title="What the generator decides for you">
            <p>
              Turning a sample into a schema is mostly mechanical, but a few decisions decide
              whether the result accepts tomorrow&apos;s data or rejects it. This tool makes
              those decisions the same way the code generators on this site do: from evidence in
              the sample, never from a guess.
            </p>
            <ProseList
              items={[
                <>
                  <strong className="font-medium text-slate-900">Required means observed.</strong>{" "}
                  A key is required only if every sampled element carries it. A single record is
                  marked required in full, which is honest about how little evidence it had.
                </>,
                <>
                  <strong className="font-medium text-slate-900">Numbers widen safely.</strong> A
                  whole number becomes <InlineCode>integer</InlineCode>, but one fractional value
                  widens the field to <InlineCode>number</InlineCode> so the schema keeps
                  validating.
                </>,
                <>
                  <strong className="font-medium text-slate-900">Mixed primitives become type
                  arrays.</strong> A field that is a string in one record and null in another is
                  emitted as <InlineCode>{"{ \"type\": [\"string\", \"null\"] }"}</InlineCode>;
                  mixtures involving objects use <InlineCode>anyOf</InlineCode>.
                </>,
                <>
                  <strong className="font-medium text-slate-900">Nested objects get names.</strong>{" "}
                  Repeated shapes are hoisted into <InlineCode>$defs</InlineCode> and referenced
                  with <InlineCode>$ref</InlineCode>, so the root reads top-down instead of as one
                  deeply nested literal.
                </>,
              ]}
            />
          </ContentSection>

          <ContentSection id="limits" title="Where a sample stops being enough">
            <p>
              A generated schema is a starting point, not a contract. It cannot know that a
              field holding <InlineCode>129.5</InlineCode> is a price and not a quantity, or that
              an ISO date string should carry a <InlineCode>format: date-time</InlineCode> rule.
              Add those four constraints by hand before you rely on the schema in CI.
            </p>
            <ProseList
              items={[
                <>Which keys are truly required in every future response.</>,
                <>Which numbers are money, and need a decimal or integer-minor-units rule.</>,
                <>Which strings are dates, emails, UUIDs or URLs, and need a format.</>,
                <>Which fields are enums rather than any string at all.</>,
              ]}
            />
            <p>
              The same sampling rule matters when the underlying values are large integers:
              by the time JavaScript reads them, precision may already be gone. The guide to{" "}
              <Link
                href="/guides/why-json-numbers-lose-precision"
                className="text-blue-700 underline underline-offset-2"
              >
                why JSON numbers lose precision
              </Link>{" "}
              explains what to watch for before you generate a schema from such a payload.
            </p>
          </ContentSection>

          <FaqSection items={FAQ} path={PATH} />

          <RelatedTools current={PATH} />
        </div>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "JSON to JSON Schema Generator",
          url: absoluteUrl(PATH),
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          description:
            "Generate a JSON Schema draft 2020-12 document from a JSON sample in the browser, inferring required keys, types and nested definitions.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          isAccessibleForFree: true,
        }}
      />
    </>
  );
}
