import Link from "next/link";
import { guidesForTool } from "@/lib/guides";
import { TOOLS, getRelatedTools } from "@/lib/tools";

/**
 * Curated cross-links for each tool page: dedicated guides first, then four
 * contextually related sibling tools instead of repeating all 14 tools on every
 * page.
 */
export function RelatedTools({ current }: { current: string }) {
  const guides = guidesForTool(current).slice(0, 4);
  const related = getRelatedTools(current);

  if (guides.length === 0 && related.length === 0) return null;

  return (
    <div className="space-y-10">
      {guides.length > 0 ? (
        <section aria-labelledby="related-guides-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="related-guides-heading"
              className="text-xl font-semibold tracking-tight text-slate-900"
            >
              Related guides
            </h2>
            <Link
              href="/guides"
              className="text-sm text-blue-700 underline underline-offset-2"
            >
              All guides
            </Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={guide.href}
                className="group flex flex-col rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                  {guide.topic}
                </span>
                <span className="mt-1 flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900 group-hover:underline">
                    {guide.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-slate-400 transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </span>
                <span className="mt-1.5 flex-1 text-[13px] leading-relaxed text-slate-600">
                  {guide.summary}
                </span>
                <span className="mt-2.5 text-xs text-slate-500">
                  {guide.readingMinutes} min read
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section aria-labelledby="related-tools-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2
              id="related-tools-heading"
              className="text-xl font-semibold tracking-tight text-slate-900"
            >
              Related tools
            </h2>
            <Link
              href="/tools"
              className="text-sm text-blue-700 underline underline-offset-2"
            >
              Browse all {TOOLS.length} tools
            </Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {related.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900">
                    {tool.heading}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-slate-400 transition-transform group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </span>
                <span className="mt-1.5 block text-[13px] leading-relaxed text-slate-600">
                  {tool.summary}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
