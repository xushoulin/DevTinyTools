/**
 * Last edit date for every page the sitemap lists outside /guides.
 *
 * `lastmod` is a claim about the page, not about the build. Deriving it from
 * the clock makes these ten URLs announce the same second on every deployment,
 * which is not true, and a crawler that sees a date it cannot trust stops
 * reading the field at all. Guide dates already come from the registry, so only
 * these were wrong.
 *
 * Each value is the date of the last commit that touched the page. Bump it when
 * the page itself changes — not when the code around it does.
 */
export const CORE_PAGE_DATES = {
  "/": "2026-12-14",
  "/fix-broken-json": "2026-12-09",
  "/json-errors": "2026-12-14",
  "/hermes-audit": "2026-12-14",
  "/json-viewer-pro": "2026-12-09",
  "/api-response-inspector": "2026-12-10",
  "/tools": "2026-12-02",
  "/about": "2026-12-02",
  "/contact": "2026-12-02",
  "/privacy-policy": "2026-12-02",
  "/terms": "2026-11-21",
  "/refund": "2026-11-21",
  "/guides": "2026-12-02",
  "/methodology": "2026-11-30",
} as const;

export const TOOL_PAGE_DATES: Record<string, string> = {
  "/json-viewer": "2026-12-14",
  "/json-repair": "2026-12-02",
  "/json-formatter": "2026-12-14",
  "/json-validator": "2026-12-14",
  "/json-minifier": "2026-12-02",
  "/json-diff": "2026-12-02",
  "/json-escape": "2026-12-02",
  "/json-to-csv": "2026-12-02",
  "/json-to-typescript": "2026-12-02",
  "/json-to-go": "2026-12-02",
  "/csv-to-json": "2026-12-02",
  "/json-to-java": "2026-12-02",
  "/json-to-csharp": "2026-12-02",
  "/json-to-python": "2026-12-02",
  "/json-to-yaml": "2026-12-02",
  "/json-to-schema": "2026-12-02",
};
