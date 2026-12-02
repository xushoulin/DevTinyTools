import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { GUIDES, GUIDE_TOPICS, formatGuideDate } from "@/lib/guides";
import { TOOLS } from "@/lib/tools";
import { pageMetadata } from "@/lib/metadata";
import { SITE_NAME, absoluteUrl } from "@/lib/site";

const PATH = "/guides";

export const metadata = pageMetadata({
  title: "JSON Guides",
  description:
    "Measured guides to JSON behaviour: parser errors, number precision, diffs, JSON5 syntax, and converting JSON to CSV, YAML, TypeScript, Go, Java, C# and Python.",
  path: PATH,
});

function topicAnchor(topic: string): string {
  return `topic-${topic.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export default function GuidesIndexPage() {
  const topicGroups = GUIDE_TOPICS.map((topic) => ({
    topic,
    id: topicAnchor(topic),
    items: GUIDES.filter((guide) => guide.topic === topic),
  })).filter((group) => group.items.length > 0);

  return (
    <>
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides" }]} />

        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          JSON guides
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
          {GUIDES.length} measured guides covering what JSON actually does in practice: real
          parser messages, round-trip number limits, compression behaviour, and typing or
          format conversions. No twenty-minute read — the numbers come from measurements
          taken in this project.
        </p>

        <nav
          aria-label="Guide topics"
          className="mt-6 flex flex-wrap gap-2"
        >
          {topicGroups.map((group) => (
            <a
              key={group.id}
              href={`#${group.id}`}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              {group.topic} ({group.items.length})
            </a>
          ))}
        </nav>

        <div className="mt-8 space-y-10">
          {topicGroups.map((group) => (
            <section key={group.id} id={group.id} aria-labelledby={`${group.id}-heading`} className="scroll-mt-20">
              <h2
                id={`${group.id}-heading`}
                className="text-lg font-semibold tracking-tight text-slate-900"
              >
                {group.topic}
              </h2>
              <ul className="mt-3 space-y-4">
                {group.items.map((guide) => (
                  <li key={guide.slug}>
                    <article className="rounded-lg border border-slate-200 bg-white p-5">
                      <h3 className="text-base font-semibold tracking-tight text-slate-900">
                        <Link href={guide.href} className="hover:underline">
                          {guide.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                        {guide.summary}
                      </p>
                      <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                        <time dateTime={guide.updatedAt ?? guide.publishedAt}>
                          {guide.updatedAt
                            ? `Updated ${formatGuideDate(guide.updatedAt)}`
                            : formatGuideDate(guide.publishedAt)}
                        </time>
                        <span aria-hidden="true">·</span>
                        <span>{guide.readingMinutes} min read</span>
                        <span aria-hidden="true">·</span>
                        <Link
                          href={guide.relatedTool.href}
                          className="text-blue-700 underline underline-offset-2"
                        >
                          {guide.relatedTool.name}
                        </Link>
                      </p>
                    </article>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p className="mt-8 text-sm leading-relaxed text-slate-600">
          Looking for the tools instead? Every page is listed in{" "}
          <Link href="/tools" className="text-blue-700 underline underline-offset-2">
            all {TOOLS.length} tools
          </Link>
          , grouped by the task you are trying to finish.
        </p>

      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${SITE_NAME} JSON guides`,
          url: absoluteUrl(PATH),
          inLanguage: "en",
          description:
            "Short, measured guides to JSON parser errors, number precision, document comparison, JSON5 syntax and minification.",
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: GUIDES.length,
            itemListElement: GUIDES.map((guide, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: guide.title,
              url: absoluteUrl(guide.href),
            })),
          },
        }}
      />
    </>
  );
}
