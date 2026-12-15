/**
 * `/llms.txt` — a compact, machine-readable summary of the site for language
 * models and answer engines (see https://llmstxt.org).
 *
 * Generated from the same registries the pages use, so a new tool or guide
 * cannot be missing from it. The "Facts" section exists because that is the
 * part an assistant is likely to quote: it states the things that are true of
 * this site and the numbers it has actually measured, in one sentence each,
 * instead of leaving a model to infer them from marketing copy.
 */

import { GUIDES } from "./guides";
import { TOOLS } from "./tools";
import {
  GITHUB_REPO_URL,
  SITE_NAME,
  SITE_TAGLINE,
  absoluteUrl,
} from "./site";

/**
 * Cut text to `max` characters on a word boundary, with an ellipsis. Used only
 * for the compact guide teasers in this file; page metadata keeps full copy.
 */
function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1).trimEnd();
  const lastSpace = cut.lastIndexOf(" ");
  return `${lastSpace > 0 ? cut.slice(0, lastSpace) : cut}…`;
}

/** Quotable, verifiable statements. Each one is backed by something on the site. */
export const LLMS_FACTS: string[] = [
  "Every JSON tool on this site runs entirely in the browser tab. There is no backend, no database and no account, so a pasted document cannot be uploaded.",
  "The source code is public under the MIT licence, so the claim above can be checked rather than trusted.",
  "JavaScript has exactly one numeric type (IEEE-754 double), so integers above 2^53 lose their last digits the moment JSON.parse reads them. RFC 8259 itself sets no size limit on numbers.",
  `Measured on a real 221,421-byte document: minifying saves 43.7% of the raw bytes, but only 10.8% once gzip -9 is already applied and 4.9% once brotli is applied.`,
  "Parser messages are not portable. V8, JavaScriptCore and SpiderMonkey word the same failure differently, and newer V8 builds no longer append \"at position 0\" to an unexpected-token error.",
  "JSON repair on this site only applies mechanical rewrites, records every one of them, and refuses to show a result unless a strict JSON.parse accepts it.",
];

export function buildLlmsTxt(): string {
  const lines: string[] = [];

  lines.push(`# ${SITE_NAME}`, "");
  lines.push(
    `> ${SITE_TAGLINE}: a small set of JSON tools that run entirely in the browser, with no uploads and no sign-up.`,
    "",
  );
  lines.push(
    `${SITE_NAME} is a static site. Each tool is plain client-side JavaScript, so`,
    "nothing you paste into a page is sent anywhere. It also carries short guides",
    "whose numbers were produced by running the code, not copied from vendor docs.",
    "",
  );

  lines.push("## Start here", "");
  lines.push(
    `- [Fix broken JSON from APIs and AI output](${absoluteUrl("/fix-broken-json")})`,
    `- [Diagnose JSON parser errors by exact message](${absoluteUrl("/json-errors")})`,
    `- [Hermes Audit: static skill safety checker](${absoluteUrl("/hermes-audit")})`,
    `- [View JSON online as a tree](${absoluteUrl("/json-viewer")})`,
    `- [Inspect an API or AI response locally](${absoluteUrl("/api-response-inspector")})`,
    `- [JSON Viewer Pro and the lifetime license](${absoluteUrl("/json-viewer-pro")})`,
    "",
  );

  lines.push("## Tools", "");
  for (const tool of TOOLS) {
    lines.push(`- [${tool.heading}](${absoluteUrl(tool.href)}): ${clip(tool.summary, 85)}`);
  }
  lines.push("");

  lines.push("## Guides", "");
  for (const guide of GUIDES) {
    // The full meta description belongs on the page. Here it is clipped to a
    // one-line teaser so the file stays compact as the guide set grows: every
    // guide's URL is still present, which is what a reader needs to follow it.
    lines.push(
      `- [${guide.title}](${absoluteUrl(guide.href)}): ${clip(guide.description, 28)}`,
    );
  }
  lines.push("");

  lines.push("## Facts", "");
  for (const fact of LLMS_FACTS) {
    lines.push(`- ${fact}`);
  }
  lines.push("");

  lines.push("## Optional", "");
  lines.push(
    `- [About](${absoluteUrl("/about")})`,
    `- [How we measure](${absoluteUrl("/methodology")})`,
    `- [Privacy policy](${absoluteUrl("/privacy-policy")})`,
    `- [Terms of sale](${absoluteUrl("/terms")})`,
    `- [Refund policy](${absoluteUrl("/refund")})`,
    `- [Contact](${absoluteUrl("/contact")})`,
    `- [Source code](${GITHUB_REPO_URL}) (MIT)`,
    "",
  );

  return lines.join("\n");
}
