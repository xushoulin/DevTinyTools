import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CodeBlock, ContentSection, InlineCode, ProseList } from "@/components/content-section";
import { pageMetadata } from "@/lib/metadata";
import {
  CROSS_ENGINE_VERSIONS,
  ESCAPE_VERSIONS,
  MEASUREMENT_PROVENANCE,
  SIZE_MEASUREMENTS,
} from "@/lib/json-references";
import { PYTHON_VERSIONS } from "@/lib/python-decode";
import { GITHUB_REPO_URL, SITE_NAME } from "@/lib/site";

export const metadata = pageMetadata({
  title: "How we measure",
  description:
    "Every number on DevTinyTools comes from running the same input through real parsers and compressors. Here are the versions, the inputs and the commands to reproduce them.",
  path: "/methodology",
});

const VERSIONS = [
  { label: "Node / V8", value: CROSS_ENGINE_VERSIONS.node, usedFor: "Browser parser messages, round trips, escapes" },
  { label: "Python / CPython", value: CROSS_ENGINE_VERSIONS.python, usedFor: "JSONDecodeError messages and bytes handling" },
  { label: "MySQL", value: CROSS_ENGINE_VERSIONS.mysql, usedFor: "CAST … AS JSON rejection messages" },
  { label: "Ruby", value: ESCAPE_VERSIONS.ruby, usedFor: "Escape-sequence comparison" },
];

export default function MethodologyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "How we measure" }]} />

      <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
        How we measure
      </h1>
      <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
        {MEASUREMENT_PROVENANCE} This page is the audit trail: which versions produced the
        numbers, what the inputs were, and how to get the same output on your own machine.
      </p>

      <div className="mt-8 space-y-9">
        <ContentSection id="why" title="Why this page exists">
          <p>
            A number quoted without a method is a claim you have to take on trust. Parser
            messages change between releases, compression size depends on the document, and
            a serializer&apos;s default output is not a property of the data format. So every
            table on this site is generated from a real run, with the input and engine version
            kept beside the result.
          </p>
          <p>
            The source is public under the MIT licence. If a row here is wrong, the fix is a
            pull request against the measurement script, not a comment on a page.
          </p>
        </ContentSection>

        <ContentSection id="versions" title="Engines used">
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
              <caption className="sr-only">Parser and compressor versions used for measurements</caption>
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                  <th scope="col" className="px-3 py-2 font-semibold">Engine</th>
                  <th scope="col" className="px-3 py-2 font-semibold">Version</th>
                  <th scope="col" className="px-3 py-2 font-semibold">Used for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 align-top">
                {VERSIONS.map((row) => (
                  <tr key={row.label}>
                    <td className="px-3 py-2.5 font-medium text-slate-900">{row.label}</td>
                    <td className="px-3 py-2.5 font-mono text-[12px] text-slate-800">{row.value}</td>
                    <td className="px-3 py-2.5 text-slate-600">{row.usedFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            The Python comparison was run under {PYTHON_VERSIONS.join(", ")}. The only row
            that moved across those releases was the trailing-comma message, which is why the{" "}
            <Link href="/guides/json-decode-error" className="text-blue-700 underline underline-offset-2">
              JSONDecodeError guide
            </Link>{" "}
            calls it out explicitly.
          </p>
        </ContentSection>

        <ContentSection id="reproduce" title="Reproduce the parser tables">
          <p>
            The browser messages are the literal <InlineCode>error.message</InlineCode> values
            from <InlineCode>JSON.parse</InlineCode>. The Python table comes from a script in
            the repository; run it with the interpreter you want to check:
          </p>
          <CodeBlock>{`git clone ${GITHUB_REPO_URL}
cd DevTinyTools
python3 scripts/measure-python-json.py`}</CodeBlock>
          <p>
            The script prints each malformed document next to the exact{" "}
            <InlineCode>JSONDecodeError</InlineCode> it produced, including{" "}
            <InlineCode>msg</InlineCode>, <InlineCode>lineno</InlineCode>,{" "}
            <InlineCode>colno</InlineCode> and <InlineCode>pos</InlineCode>. A second block
            covers bytes versus text: a UTF-8 BOM, a UTF-16 payload and a Latin-1 byte each
            take a different path through the decoder.
          </p>
        </ContentSection>

        <ContentSection id="compression" title="Reproduce the size table">
          <p>
            The compression figures use one document: 400 orders with a consistent object
            shape, indented with two spaces. It is deliberately repetitive, which makes it a
            best case for a compressor and a worst case for minification. The raw file is
            221,421 bytes.
          </p>
          <CodeBlock>{`gzip -9 -c document.json | wc -c
brotli -c document.json | wc -c
node -e 'const d=require("./document.json");process.stdout.write(JSON.stringify(d))' > min.json
gzip -9 -c min.json | wc -c
brotli -c min.json | wc -c`}</CodeBlock>
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full min-w-[480px] border-collapse text-left text-[13px]">
              <caption className="sr-only">Measured size of the sample document in six forms</caption>
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-500">
                  <th scope="col" className="px-3 py-2 font-semibold">Form</th>
                  <th scope="col" className="px-3 py-2 font-semibold">Size</th>
                  <th scope="col" className="px-3 py-2 font-semibold">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 align-top">
                {SIZE_MEASUREMENTS.map((row) => (
                  <tr key={row.form}>
                    <td className="px-3 py-2.5 text-slate-800">{row.form}</td>
                    <td className="px-3 py-2.5 font-mono text-[12px] text-slate-800">{row.size}</td>
                    <td className="px-3 py-2.5 text-slate-600">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Those numbers are not a promise about your payload. A document full of unique IDs
            compresses worse, so minification keeps more of its advantage. The{" "}
            <Link href="/guides/json-minify-vs-gzip" className="text-blue-700 underline underline-offset-2">
              minify vs gzip guide
            </Link>{" "}
            explains the mechanism.
          </p>
        </ContentSection>

        <ContentSection id="limits" title="What these measurements do not prove">
          <ProseList
            items={[
              <>
                <strong className="font-medium text-slate-900">A message is not a diagnosis.</strong>{" "}
                Parser text describes where the engine stopped. The same message can come from
                an empty body, an HTML page or a missing brace; the first character is often
                more useful than the sentence.
              </>,
              <>
                <strong className="font-medium text-slate-900">One document is one data point.</strong>{" "}
                The compression table is a measured example, not a benchmark across file types.
                The commands above let you repeat it with your own data.
              </>,
              <>
                <strong className="font-medium text-slate-900">Versions matter.</strong>{" "}
                An error string that is exact on Node {CROSS_ENGINE_VERSIONS.node} may differ on
                the browser in your hand. Treat positions as pointers, not contracts.
              </>,
              <>
                <strong className="font-medium text-slate-900">Local processing has a limit.</strong>{" "}
                Tools here use the browser&apos;s numeric type, so integers above 2^53 change on a
                parse/stringify round trip. The{" "}
                <Link href="/guides/why-json-numbers-lose-precision" className="text-blue-700 underline underline-offset-2">
                  precision guide
                </Link>{" "}
                shows the exact boundary.
              </>,
            ]}
          />
        </ContentSection>

        <ContentSection id="source" title="Read the source">
          <p>
            The measurement tables, the guides and the tools all ship from the same repository:
            {" "}
            <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline underline-offset-2">
              {GITHUB_REPO_URL}
            </a>
            . {SITE_NAME} publishes the scripts so a claim can be checked rather than trusted.
          </p>
        </ContentSection>
      </div>
    </div>
  );
}
