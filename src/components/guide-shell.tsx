import Link from "next/link";
import type { ReactNode } from "react";
import { AdSlot } from "@/components/ad-slot";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { TrackedLink } from "@/components/tracked-link";
import { buttonClass } from "@/components/ui/button";
import { formatGuideDate, otherGuides, relatedGuides, type GuideDefinition } from "@/lib/guides";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

interface GuideTocItem {
  id: string;
  label: string;
}

interface GuideShellProps {
  guide: GuideDefinition;
  toc?: GuideTocItem[];
  children: ReactNode;
}

/**
 * Shared frame for every guide: breadcrumbs, title block, the article body, a
 * link back to the matching tool and the other guides.
 *
 * The Article structured data lives here rather than in each page, so a guide
 * cannot ship without it.
 */
export function GuideShell({ guide, toc, children }: GuideShellProps) {
  const related = relatedGuides(guide);
  // The curated links are rendered above, so repeating them in the generic list
  // would just make the page longer without adding an edge.
  const more = otherGuides(
    guide.slug,
    related.map((item) => item.slug),
  ).slice(0, 6);
  const modified = guide.updatedAt ?? guide.publishedAt;

  return (
    <>
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Guides", href: "/guides" },
            { label: guide.shortTitle },
          ]}
        />

        <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-blue-700">
          {guide.topic}
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          {guide.title}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{guide.lede}</p>

        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
          <time dateTime={guide.publishedAt}>{formatGuideDate(guide.publishedAt)}</time>
          {guide.updatedAt && guide.updatedAt !== guide.publishedAt ? (
            <>
              <span aria-hidden="true">·</span>
              <span>
                Updated{" "}
                <time dateTime={guide.updatedAt}>{formatGuideDate(guide.updatedAt)}</time>
              </span>
            </>
          ) : null}
          <span aria-hidden="true">·</span>
          <span>{guide.readingMinutes} min read</span>
          <span aria-hidden="true">·</span>
          <span>
            Tool:{" "}
            <Link
              href={guide.relatedTool.href}
              className="text-blue-700 underline underline-offset-2"
            >
              {guide.relatedTool.name}
            </Link>
          </span>
        </p>

        {toc && toc.length > 0 ? (
          <nav
            aria-label="On this page"
            className="mt-6 rounded-lg border border-slate-200 bg-white px-4 py-3"
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              On this page
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-slate-900"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <article className="mt-9 space-y-9 text-sm leading-relaxed text-slate-600">
          {children}
        </article>

        <AdSlot slot="contentMiddle" />

        <aside className="mt-10 rounded-lg border border-slate-200 bg-white p-5">
          <h2 className="text-sm font-semibold text-slate-900">Try it on your own data</h2>
          <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
            {guide.relatedTool.name} runs entirely in this tab. Nothing you paste is
            uploaded, stored or logged.
          </p>
          <TrackedLink
            href={guide.relatedTool.href}
            className={`${buttonClass("primary")} mt-4`}
            eventName="guide_tool_click"
            params={{ guide: guide.slug, tool: guide.relatedTool.href }}
          >
            Open {guide.relatedTool.name}
          </TrackedLink>
        </aside>

        {related.length > 0 ? (
          <nav aria-label="Related reading" className="mt-10">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Related reading
            </h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.href}
                    className="group flex h-full flex-col rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                      {item.topic}
                    </span>
                    <span className="mt-1 text-sm font-medium text-slate-900 group-hover:underline">
                      {item.title}
                    </span>
                    <span className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                      {item.summary}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <nav aria-label="More guides" className="mt-10 border-t border-slate-200 pt-6">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            More guides
          </h2>
          <ul className="mt-3 space-y-3">
            {more.map((item) => (
              <li key={item.slug}>
                <Link
                  href={item.href}
                  className="group block rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300"
                >
                  <span className="text-sm font-medium text-slate-900 group-hover:underline">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-[13px] leading-relaxed text-slate-600">
                    {item.summary}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs">
            <Link
              href="/guides"
              className="text-slate-600 underline underline-offset-2 hover:text-slate-900"
            >
              All guides
            </Link>
          </p>
        </nav>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.title,
          description: guide.description,
          image: [absoluteUrl("/og-image.png")],
          datePublished: guide.publishedAt,
          dateModified: modified,
          inLanguage: "en",
          about: guide.topic,
          url: absoluteUrl(guide.href),
          mainEntityOfPage: absoluteUrl(guide.href),
          author: {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: SITE_NAME,
            url: absoluteUrl("/about"),
          },
          publisher: {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: SITE_NAME,
            logo: {
              "@type": "ImageObject",
              url: absoluteUrl("/logo-512.png"),
              width: 512,
              height: 512,
            },
          },
          isPartOf: {
            "@type": "CollectionPage",
            name: `${SITE_NAME} guides`,
            url: absoluteUrl("/guides"),
          },
        }}
      />
    </>
  );
}
