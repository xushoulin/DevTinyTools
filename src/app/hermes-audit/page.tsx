import Link from "next/link";
import { ContentSection, ProseList } from "@/components/content-section";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { ToolPageHeader } from "@/components/tool-page-header";
import { buttonClass } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { GITHUB_REPO_URL, absoluteUrl } from "@/lib/site";

const PATH = "/hermes-audit";

export const metadata = pageMetadata({
  title: "Hermes Audit - Static Skill Safety Checker",
  description:
    "A static linter for Hermes Agent skills and plugins: detect unpinned git refs, path traversal, dangerous shell commands and overbroad permissions before installation.",
  path: PATH,
});

const FAQ = [
  {
    question: "Does Hermes Audit execute the skill or plugin it scans?",
    answer:
      "No. It reads files and applies static rules. It does not import, execute or install the code it checks.",
  },
  {
    question: "Does passing the audit mean a skill is safe?",
    answer:
      "No. Static checks catch known high-risk patterns, but they cannot prove runtime safety. Treat a clean report as one signal, not as a guarantee.",
  },
  {
    question: "Which rules are implemented in the MVP?",
    answer:
      "The first version checks for mutable git references, path traversal patterns, dangerous shell commands and wildcard permission grants. Findings include the file, line, severity and a short excerpt.",
  },
  {
    question: "Can I use it in CI?",
    answer:
      "Yes. Run it against a checked-out plugin or skill directory. Use --json for machine-readable output and --fail-on to choose the severity threshold that should fail the build.",
  },
];

export default function HermesAuditPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <ToolPageHeader
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Hermes Audit" },
          ]}
          title="Hermes Audit"
          description="A static safety checker for Hermes Agent skills and plugins. Find risky patterns before you install third-party code."
        />

        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href={`${GITHUB_REPO_URL}/tree/main/scripts`}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("primary")}
          >
            View source
          </Link>
          <Link href="/guides/what-is-a-json-file" className={buttonClass("secondary")}>
            Related: JSON files
          </Link>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <ContentSection id="checks" title="What the MVP checks">
            <ProseList
              items={[
                "Unpinned git refs: mutable branches such as main, master or latest in MCP and plugin manifests.",
                "Path traversal: ../ segments, encoded traversal and absolute paths outside the package root.",
                "Dangerous shell: curl or wget piped into a shell, eval $(...), recursive deletion of broad paths and reverse-shell patterns.",
                "Overbroad permissions: wildcard grants and all-permissions flags.",
              ]}
            />
          </ContentSection>

          <ContentSection id="use" title="Run it locally">
            <p>From a checkout of the repository:</p>
            <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-[12px] leading-relaxed text-slate-700">
              <code>{`npm install
npm run hermes:audit -- ./path/to/plugin
npm run hermes:audit -- ./path/to/plugin --json
npm run hermes:audit -- ./path/to/plugin --fail-on=critical`}</code>
            </pre>
            <p>
              The CLI exits with code 1 when a finding meets the selected threshold, so it can
              be used in CI.
            </p>
          </ContentSection>
        </div>

        <ContentSection id="limits" title="What it cannot prove">
          <p>
            Hermes Audit is a static policy checker, not a sandbox and not a runtime security
            product. It cannot inspect code generated after installation, network responses,
            model output or behaviour that depends on runtime state.
          </p>
          <p>
            A clean report means the scanned files did not match the implemented rules. It does
            not mean the skill is trustworthy. Combine it with pinned dependencies, least
            privilege, isolated environments and human review.
          </p>
        </ContentSection>

        <div className="mt-12">
          <FaqSection items={FAQ} path={PATH} />
        </div>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Hermes Audit",
          url: absoluteUrl(PATH),
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Any",
          description:
            "Static safety checker for Hermes Agent skills and plugins, detecting unpinned refs, path traversal and dangerous shell patterns.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          isAccessibleForFree: true,
        }}
      />
    </>
  );
}
