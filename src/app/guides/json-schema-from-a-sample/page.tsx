import Link from "next/link";
import {
  CodeBlock,
  ContentSection,
  InlineCode,
  ProseList,
} from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { GuideShell } from "@/components/guide-shell";
import { getGuide } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

const SLUG = "json-schema-from-a-sample";
const guide = getGuide(SLUG)!;

export const metadata = pageMetadata({
  title: "JSON Schema from a sample: what it can prove",
  description: guide.description,
  path: guide.href,
});

/** Verbatim output of emitJsonSchema(inferType(SCHEMA_EXAMPLE), { rootName: "User" }). */
const TWO_SAMPLES = `{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "User",
  "type": "array",
  "items": {
    "$ref": "#/$defs/UserItem"
  },
  "$defs": {
    "UserItem": {
      "type": "object",
      "properties": {
        "id": { "type": "integer" },
        "email": { "type": "string" },
        "displayName": { "type": "string" },
        "avatarUrl": { "type": "string" },
        "roles": { "type": "array", "items": { "type": "string" } },
        "lastSeenAt": { "type": ["string", "null"] },
        "score": { "type": "number" }
      },
      "required": [
        "id", "email", "displayName", "roles", "lastSeenAt", "score"
      ],
      "additionalProperties": false
    }
  }
}`;

/** Same generator, one record: avatarUrl becomes required, score becomes integer. */
const ONE_SAMPLE = `"avatarUrl": { "type": "string" },   // present in properties
"lastSeenAt": { "type": "string" }, // no null seen
"score": { "type": "integer" },     // no fraction seen
"required": ["id", "email", "displayName", "avatarUrl",
             "roles", "lastSeenAt", "score"]`;

const SCHEMA_INPUT = `[
  { "id": 1042, "email": "ada@example.com", "displayName": "Ada",
    "avatarUrl": "https://cdn.example.com/ada.png", "roles": ["admin", "editor"],
    "lastSeenAt": "2026-11-01T09:30:00Z", "score": 12 },
  { "id": 1043, "email": "alan@example.com", "displayName": "Alan",
    "roles": ["viewer"], "lastSeenAt": null, "score": 9.5 }
]`;

const DECISIONS = [
  {
    situation: "A key is missing from one record",
    writes: "Left out of required",
    consequence:
      "Correct for that sample. If the key is actually always sent, you under-constrained — add it back by hand.",
  },
  {
    situation: "Whole numbers, then one fraction",
    writes: "integer widens to number",
    consequence:
      "integer would reject the fractional record. Widening keeps the schema valid; narrowing by hand is a real decision.",
  },
  {
    situation: "null appears alongside a type",
    writes: 'type: ["string", "null"]',
    consequence:
      "null is a value, not an absent key. The union records exactly what the sample contained.",
  },
  {
    situation: "Object or primitive in the same field",
    writes: "anyOf",
    consequence:
      "A primitive-only union fits in a type array; the moment an object joins, the schema needs anyOf.",
  },
  {
    situation: "A nested object shape",
    writes: "$defs + $ref",
    consequence:
      "Repeated shapes are named and referenced, so a change to the shape is made once.",
  },
  {
    situation: "A key no record showed",
    writes: "additionalProperties: false",
    consequence:
      "Strict by default: unknown keys fail validation. Turn it off for responses that gain fields over time.",
  },
];

const CANNOT_DECIDE = [
  <>
    <strong className="font-medium text-slate-900">Which keys are truly required.</strong>{" "}
    The generator knows which keys were present, not which ones the contract
    promises. A key in every record of a small sample may still be optional in
    production.
  </>,
  <>
    <strong className="font-medium text-slate-900">Which numbers are money.</strong>{" "}
    A price of <InlineCode>129.5</InlineCode> is just a number. Add a{" "}
    <InlineCode>multipleOf</InlineCode> rule, or store minor units as integers —
    the sample cannot tell you which you need.
  </>,
  <>
    <strong className="font-medium text-slate-900">Which strings have a format.</strong>{" "}
    An ISO timestamp, an email and a UUID are all <InlineCode>string</InlineCode>{" "}
    to a generator. <InlineCode>format: date-time</InlineCode> and{" "}
    <InlineCode>pattern</InlineCode> are yours to add.
  </>,
  <>
    <strong className="font-medium text-slate-900">Which fields are enums.</strong>{" "}
    A status field showing <InlineCode>&quot;shipped&quot;</InlineCode> becomes{" "}
    <InlineCode>string</InlineCode>, not a one-value enum. That is the only honest
    reading of a single observation.
  </>,
];

const FAQ = [
  {
    question: "What is a JSON Schema, in one sentence?",
    answer:
      "A document that describes another JSON document: which keys may appear, which are required, and what type each value must be. Validators read it to accept or reject data, editors read it to autocomplete, and code generators read it to produce types.",
  },
  {
    question: "Why draft 2020-12, and what are $defs?",
    answer:
      "2020-12 is the current standard. Nested object shapes are collected under $defs and referenced with $ref — the spelling used from 2019-09 onward. Older drafts called the same thing definitions. Ajv, Python's jsonschema and most editors read 2020-12 directly.",
  },
  {
    question: "Why is a field in my output optional when I expected it to be required?",
    answer:
      "Because at least one record in your sample did not carry it. The generator marks a key required only when every sampled element has it. If the field really is always present, add it to required yourself — or repaste a sample that represents the full response.",
  },
  {
    question: "Should additionalProperties be true or false?",
    answer:
      "False is the safer default for a fixed contract: a new, unrecognised key fails validation instead of passing silently. Set it to true for responses that gain optional fields over time, where failing on every new field would create constant alert noise.",
  },
  {
    question: "Can I use the generated schema as an OpenAPI document?",
    answer:
      "Not directly — a schema has no paths. OpenAPI 3.1 adopts JSON Schema 2020-12 wholesale, so the same shapes can be wrapped in components.schemas and attached to the routes you know. A sample tells you data shapes, never endpoints.",
  },
  {
    question: "Is a generated schema better than generated TypeScript types?",
    answer:
      "They solve different halves. Types are checked at compile time and then erased, so they cannot inspect a response from a server you do not control. A schema exists at runtime and can reject a bad response with the failing path. The /json-to-typescript guide covers that boundary in detail.",
  },
];

export default function Page() {
  return (
    <GuideShell guide={guide}>
      <ContentSection id="one-sample" title="One record is not a contract">
        <p>
          Here are two responses from <InlineCode>GET /api/users</InlineCode>. The
          second omits <InlineCode>avatarUrl</InlineCode>, has a{" "}
          <InlineCode>null</InlineCode> last-seen time and a fractional score —
          three ordinary differences that a single-sample generator would get
          wrong:
        </p>
        <CodeBlock>{SCHEMA_INPUT}</CodeBlock>
        <p>
          Fed to the{" "}
          <Link
            href="/json-to-schema"
            className="text-blue-700 underline underline-offset-2"
          >
            JSON Schema generator
          </Link>
          , that sample produces this. Read it as a list of decisions the data
          made on your behalf:
        </p>
        <CodeBlock>{TWO_SAMPLES}</CodeBlock>
        <p>
          Three lines are worth stopping at. <InlineCode>avatarUrl</InlineCode>{" "}
          is described but not required, because one record lacked it.{" "}
          <InlineCode>lastSeenAt</InlineCode> is a union of string and null,
          because a null actually appeared. And <InlineCode>score</InlineCode> is{" "}
          <InlineCode>number</InlineCode>, not <InlineCode>integer</InlineCode>,
          because <InlineCode>9.5</InlineCode> ruled the narrower type out.
        </p>
      </ContentSection>

      <ContentSection id="sampling" title="Required means observed, not promised">
        <p>
          The most useful property of a schema generator is also the most
          misunderstood: <InlineCode>required</InlineCode> is computed from
          sample count, not guessed from field names. Paste a single record and
          every key is required — the tool saw no evidence that any could be
          absent. Here is the same generator with only the first record:
        </p>
        <CodeBlock>{ONE_SAMPLE}</CodeBlock>
        <p>
          All three differences point the same way. <InlineCode>avatarUrl</InlineCode>{" "}
          becomes required, <InlineCode>lastSeenAt</InlineCode> loses its null arm
          and <InlineCode>score</InlineCode> narrows to integer. Each edit makes
          the schema stricter, and each one would reject a response you already
          know the endpoint can send. Ten mixed records are worth more than one
          perfect-looking one.
        </p>
      </ContentSection>

      <ContentSection id="decisions" title="Six decisions the generator makes for you">
        <p>
          Every JSON-to-schema tool answers the same six questions. The output
          looks different mainly because they answer differently, so these are
          worth knowing before you trust a result:
        </p>
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left text-[13px]">
            <caption className="sr-only">
              Decisions a JSON Schema generator makes from a sample
            </caption>
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                <th scope="col" className="px-3 py-2 font-semibold">
                  The sample shows
                </th>
                <th scope="col" className="px-3 py-2 font-semibold">
                  The schema writes
                </th>
                <th scope="col" className="px-3 py-2 font-semibold">
                  What it means
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 align-top">
              {DECISIONS.map((row) => (
                <tr key={row.situation}>
                  <td className="px-3 py-2.5 text-slate-800">{row.situation}</td>
                  <td className="px-3 py-2.5 whitespace-nowrap text-slate-600">
                    {row.writes}
                  </td>
                  <td className="px-3 py-2.5 text-slate-600">{row.consequence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Widening is the rule that keeps a generated schema usable: an integer
          becomes <InlineCode>number</InlineCode> at the first fraction, and a
          primitive union becomes a compact{" "}
          <InlineCode>type</InlineCode> array. A union that mixes an object with
          a primitive cannot use that shorthand, so it becomes{" "}
          <InlineCode>anyOf</InlineCode>.
        </p>
      </ContentSection>

      <ContentSection id="cannot-decide" title="Four things the sample cannot tell you">
        <p>
          A perfect generator would still stop at four questions. The data does
          not contain the answers; it is information about your domain, not
          about this payload.
        </p>
        <ProseList items={CANNOT_DECIDE} />
        <p>
          That is why a generated schema is a correct skeleton rather than a
          finished contract. The mechanical work — required keys, type unions,
          nested definitions — is done. The four edits above are yours.
        </p>
      </ContentSection>

      <ContentSection id="workflow" title="Keeping the schema honest after generation">
        <ProseList
          items={[
            <>
              <strong className="font-medium text-slate-900">Generate from real
              payloads, not from documentation.</strong>{" "}
              Docs describe the intended contract; responses describe what the
              endpoint returns today. When they disagree, the schema that
              validates traffic is the one built from traffic.
            </>,
            <>
              <strong className="font-medium text-slate-900">Name the root before
              you copy.</strong>{" "}
              The title becomes the root and prefixes nested definitions —{" "}
              <InlineCode>UserItem</InlineCode> reads better in an editor than{" "}
              <InlineCode>RootItem</InlineCode>.
            </>,
            <>
              <strong className="font-medium text-slate-900">Decide strictness per
              endpoint.</strong>{" "}
              <InlineCode>additionalProperties: false</InlineCode> on a stable
              internal contract; leave it open on a third-party response that
              adds fields without notice.
            </>,
            <>
              <strong className="font-medium text-slate-900">Commit the file and let
              it diff.</strong>{" "}
              When the API changes, a regenerated schema shows the change in
              review. One that is rebuilt invisibly at runtime gives you no
              such signal.
            </>,
          ]}
        />
        <p>
          One trap sits upstream of all of this: if the sample contains a
          very large integer, JavaScript has already lost its last digits by
          the time the schema is generated. The{" "}
          <Link
            href="/guides/why-json-numbers-lose-precision"
            className="text-blue-700 underline underline-offset-2"
          >
            number precision guide
          </Link>{" "}
          explains what to check first. For the compile-time half of the same
          problem, see{" "}
          <Link
            href="/guides/generate-typescript-types-from-json"
            className="text-blue-700 underline underline-offset-2"
          >
            JSON to TypeScript: your sample is not a schema
          </Link>
          .
        </p>
      </ContentSection>

      <FaqSection items={FAQ} path={guide.href} />
    </GuideShell>
  );
}
