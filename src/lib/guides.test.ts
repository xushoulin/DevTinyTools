import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  GUIDES,
  GUIDE_TOPICS,
  formatGuideDate,
  getGuide,
  otherGuides,
  relatedGuides,
} from "./guides";
import { TOOLS } from "./tools";
import { SITE_NAME } from "./site";

describe("GUIDES registry", () => {
  it("has at least one guide", () => {
    expect(GUIDES.length).toBeGreaterThan(0);
  });

  it("derives every href from its slug", () => {
    for (const guide of GUIDES) {
      expect(guide.href).toBe(`/guides/${guide.slug}`);
    }
  });

  it("keeps slugs and hrefs unique", () => {
    const slugs = GUIDES.map((guide) => guide.slug);
    const hrefs = GUIDES.map((guide) => guide.href);

    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it("uses URL-safe slugs", () => {
    for (const guide of GUIDES) {
      expect(guide.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });

  it("keeps meta descriptions inside the snippet limit", () => {
    for (const guide of GUIDES) {
      expect(guide.description.length).toBeLessThanOrEqual(160);
      expect(guide.description.length).toBeGreaterThan(50);
    }
  });

  it("keeps full titles inside the search snippet limit", () => {
    for (const guide of GUIDES) {
      expect(guide.title.length + ` | ${SITE_NAME}`.length).toBeLessThanOrEqual(60);
    }
  });

  it("has a summary and lede for every guide", () => {
    for (const guide of GUIDES) {
      expect(guide.summary.trim().length).toBeGreaterThan(40);
      expect(guide.lede.trim().length).toBeGreaterThan(80);
    }
  });

  it("points every guide at a tool that actually exists", () => {
    const toolHrefs = new Set(TOOLS.map((tool) => tool.href));

    for (const guide of GUIDES) {
      expect(toolHrefs.has(guide.relatedTool.href)).toBe(true);
    }
  });

  it("stores publication dates as plain ISO days", () => {
    for (const guide of GUIDES) {
      expect(guide.publishedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(guide.publishedAt))).toBe(false);
      if (guide.updatedAt) {
        expect(guide.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });

  it("quotes a plausible reading time", () => {
    for (const guide of GUIDES) {
      expect(guide.readingMinutes).toBeGreaterThanOrEqual(3);
      expect(guide.readingMinutes).toBeLessThanOrEqual(30);
    }
  });

  it("has a page file on disk for every registered guide", () => {
    const guidesDir = join(process.cwd(), "src", "app", "guides");

    for (const guide of GUIDES) {
      expect(existsSync(join(guidesDir, guide.slug, "page.tsx"))).toBe(true);
    }
  });

  it("keeps H1 titles unique, since two pages competing for one query is a self-inflicted problem", () => {
    const titles = GUIDES.map((guide) => guide.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("uses one of the declared topics", () => {
    for (const guide of GUIDES) {
      expect(GUIDE_TOPICS).toContain(guide.topic);
    }
  });

  it("never changes a slug once published, because it is the URL", () => {
    // Guards the one edit that would break an indexed link: the sitemap and the
    // page file both derive from this value.
    const expected = [
      "json-error-messages-explained",
      "why-json-numbers-lose-precision",
      "json-minify-vs-gzip",
      "json-unexpected-token-at-position-0",
      "json-unexpected-end-of-json-input",
      "json-decode-error",
      "how-to-compare-two-json-files",
      "json5-trailing-commas-and-comments",
      "convert-json-to-csv",
      "generate-typescript-types-from-json",
      "json-schema-from-a-sample",
      "convert-json-to-go-struct",
      "convert-json-to-java-pojo",
      "repair-llm-json-output",
      "convert-json-to-csharp-class",
      "json-escape-sequences",
      "bytes-encoding-json",
      "convert-json-to-python-model",
      "convert-json-to-yaml",
      "convert-csv-to-json",
      "inspect-api-response-safely",
      "validate-json-before-api-call",
      "debug-broken-ai-json-response",
      "what-is-a-json-file",
      "no-json-object-could-be-decoded",
      "requests-exceptions-jsondecodeerror",
      "json-parse-error",
    ];

    expect(GUIDES.map((guide) => guide.slug)).toEqual(expected);
  });
});

describe("getGuide", () => {
  it("finds a guide by slug", () => {
    const first = GUIDES[0];
    expect(getGuide(first.slug)?.href).toBe(first.href);
  });

  it("returns undefined for an unknown slug", () => {
    expect(getGuide("does-not-exist")).toBeUndefined();
  });
});

describe("otherGuides", () => {
  it("excludes the current guide", () => {
    const first = GUIDES[0];
    const rest = otherGuides(first.slug);

    expect(rest).toHaveLength(GUIDES.length - 1);
    expect(rest.some((guide) => guide.slug === first.slug)).toBe(false);
  });
});

describe("related guides", () => {
  it("declares two or three curated cross-links per guide", () => {
    for (const guide of GUIDES) {
      expect(guide.related.length).toBeGreaterThanOrEqual(2);
      expect(guide.related.length).toBeLessThanOrEqual(3);
    }
  });

  it("points only at slugs that exist, and never at itself", () => {
    const slugs = new Set(GUIDES.map((guide) => guide.slug));

    for (const guide of GUIDES) {
      for (const slug of guide.related) {
        expect(slugs.has(slug)).toBe(true);
        expect(slug).not.toBe(guide.slug);
      }
    }
  });

  it("never repeats a slug inside one list", () => {
    for (const guide of GUIDES) {
      expect(new Set(guide.related).size).toBe(guide.related.length);
    }
  });

  it("resolves in the order they were declared", () => {
    const guide = GUIDES[0];
    const resolved = relatedGuides(guide);

    expect(resolved).toHaveLength(guide.related.length);
    expect(resolved.map((item) => item.slug)).toEqual(guide.related);
  });

  it("keeps every guide reachable from another guide, not only from the index", () => {
    // A guide nobody links to is a page the crawler only finds through the
    // sitemap. Inbound links are what make the cluster legible.
    const inbound = new Set(GUIDES.flatMap((guide) => guide.related));

    for (const guide of GUIDES) {
      expect(inbound.has(guide.slug)).toBe(true);
    }
  });
});

describe("otherGuides with exclusions", () => {
  it("drops the guides already listed as related reading", () => {
    const guide = GUIDES[0];
    const rest = otherGuides(guide.slug, guide.related);

    expect(rest.some((item) => item.slug === guide.slug)).toBe(false);
    for (const slug of guide.related) {
      expect(rest.some((item) => item.slug === slug)).toBe(false);
    }
  });
});

describe("formatGuideDate", () => {
  it("renders an ISO day as a readable date", () => {
    expect(formatGuideDate("2026-10-22")).toBe("October 22, 2026");
    expect(formatGuideDate("2026-01-01")).toBe("January 1, 2026");
    expect(formatGuideDate("2025-12-31")).toBe("December 31, 2025");
  });

  it("returns the input unchanged when it cannot be parsed", () => {
    expect(formatGuideDate("")).toBe("");
    expect(formatGuideDate("2026-13-01")).toBe("2026-13-01");
    expect(formatGuideDate("not-a-date")).toBe("not-a-date");
  });
});
