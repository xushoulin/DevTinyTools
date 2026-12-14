/** Single source of truth for navigation, the homepage list and the sitemap. */

export interface ToolDefinition {
  href: string;
  /** Short label used in navigation and cards. */
  name: string;
  /** Full page title (H1). */
  heading: string;
  /** One-sentence description shown on cards and in metadata. */
  summary: string;
  /** Meta description; kept under ~155 characters. */
  description: string;
  category: ToolCategory;
}

export type ToolCategory = "JSON";

export const TOOLS: ToolDefinition[] = [
  {
    href: "/json-repair",
    name: "JSON Repair",
    heading: "JSON Repair",
    summary:
      "Fix broken JSON from an assistant or a config file: fences, comments, single quotes, trailing commas, Python literals and truncated tails — with every change reported.",
    description:
      "Fix broken JSON online for free. Removes fences, comments and trailing commas, fixes quotes and Python literals, and reports every change.",
    category: "JSON",
  },
  {
    href: "/json-viewer",
    name: "JSON Viewer",
    heading: "JSON Viewer",
    summary:
      "Inspect JSON as an expandable tree of objects, arrays and values, with the parser error shown when it fails.",
    description:
      "View JSON online as an expandable tree. Parse nested objects and arrays in your browser, with the exact syntax error when parsing fails.",
    category: "JSON",
  },
  {
    href: "/json-formatter",
    name: "JSON Formatter",
    heading: "JSON Formatter & Beautifier",
    summary:
      "Pretty-print JSON with 2 or 4 space indentation, check syntax and use it as a JSON beautifier or lint before copying or downloading the result.",
    description:
      "Format or beautify JSON online for free. Pretty-print with 2 or 4 spaces, run a JSON lint check, and copy or download the result. Runs in your browser.",
    category: "JSON",
  },
  {
    href: "/json-validator",
    name: "JSON Validator",
    heading: "JSON Validator & JSON Lint",
    summary:
      "Check whether a JSON document is valid, see exactly where the parser stopped, and use it as a lightweight JSON lint before sending a payload.",
    description:
      "Validate JSON online for free with a strict JSON lint check. See the exact line, column and plain-English error, plus a structure summary. Nothing is uploaded.",
    category: "JSON",
  },
  {
    href: "/json-minifier",
    name: "JSON Minifier",
    heading: "JSON Minifier",
    summary:
      "Strip whitespace from JSON and see how many bytes the minified output saves.",
    description:
      "Minify JSON online for free. Remove whitespace, compare character and byte counts, then copy or download the compact result. Runs in your browser.",
    category: "JSON",
  },
  {
    href: "/json-diff",
    name: "JSON Diff",
    heading: "JSON Diff Checker",
    summary:
      "Compare two documents and list every added, removed and changed value with its path.",
    description:
      "Compare two JSON documents online for free. See every added, removed and changed value with its exact path. Key and array order matching.",
    category: "JSON",
  },
  {
    href: "/json-escape",
    name: "JSON Escape",
    heading: "JSON Escape & Unescape",
    summary:
      "Turn raw text into a JSON string value, or decode backslashes and \\u escapes back into readable text.",
    description:
      "Escape text into a JSON string or unescape it online for free. See which sequences are not valid JSON. Processing runs entirely in your browser.",
    category: "JSON",
  },
  {
    href: "/json-to-csv",
    name: "JSON to CSV",
    heading: "JSON to CSV Converter",
    summary:
      "Turn an array of JSON objects into a CSV file you can open in a spreadsheet.",
    description:
      "Convert JSON to CSV online for free. Nested objects become dotted columns, RFC 4180 escaping, and the file downloads ready for Excel.",
    category: "JSON",
  },
  {
    href: "/json-to-typescript",
    name: "JSON to TypeScript",
    heading: "JSON to TypeScript Generator",
    summary:
      "Generate TypeScript interfaces from a JSON sample, with optional properties and unions inferred from every array element.",
    description:
      "Generate TypeScript interfaces from JSON online for free. Every array element is sampled, so keys only some records carry become optional.",
    category: "JSON",
  },
  {
    href: "/json-to-go",
    name: "JSON to Go",
    heading: "JSON to Go Struct Generator",
    summary:
      "Generate Go structs from a JSON sample, with json tags, int64 or float64 widths, pointers for null fields and omitempty for optional keys.",
    description:
      "Generate Go structs from JSON online for free. json tags, int64/float64 widths, pointers for null fields and omitempty for optional keys.",
    category: "JSON",
  },
  {
    href: "/csv-to-json",
    name: "CSV to JSON",
    heading: "CSV to JSON Converter",
    summary:
      "Convert CSV to JSON with RFC 4180 parsing, delimiter detection, dotted headers unflattened into nested objects and numbers converted only when they round-trip exactly.",
    description:
      "Convert CSV to JSON online for free. Handles quoted commas, detects the delimiter, unflattens dotted headers and keeps numbers exact.",
    category: "JSON",
  },
  {
    href: "/json-to-java",
    name: "JSON to Java",
    heading: "JSON to Java POJO Generator",
    summary:
      "Generate Java classes from JSON: primitives for required values, boxed types for optional and nullable ones, @JsonProperty for renamed keys and nested static classes.",
    description:
      "Generate Java POJOs from JSON online for free. Primitives for required fields, boxed types for nullable ones, @JsonProperty for snake_case.",
    category: "JSON",
  },
  {
    href: "/json-to-yaml",
    name: "JSON to YAML",
    heading: "JSON to YAML Converter (and back)",
    summary:
      "Convert JSON to YAML or YAML to JSON in both directions, with multi-document support, error line numbers and YAML 1.2 typing rules.",
    description:
      "Convert JSON to YAML or YAML to JSON online for free. Multi-document support, error line numbers and YAML 1.2 semantics.",
    category: "JSON",
  },
  {
    href: "/json-to-python",
    name: "JSON to Python",
    heading: "JSON to Python Class Generator",
    summary:
      "Generate Pydantic v2 models or dataclasses from JSON, with snake_case fields, Optional where a key is missing or null, and keyword keys renamed safely.",
    description:
      "Generate Python classes from JSON online for free. Pydantic v2 or dataclasses, snake_case fields and aliases for the wire keys.",
    category: "JSON",
  },
  {
    href: "/json-to-csharp",
    name: "JSON to C#",
    heading: "JSON to C# Class Generator",
    summary:
      "Generate C# classes from JSON with nullable annotations taken from every record, initialisers that avoid CS8618 and [JsonPropertyName] for each wire key.",
    description:
      "Generate C# classes from JSON online for free. #nullable enable, CS8618-safe initialisers and [JsonPropertyName] on every key.",
    category: "JSON",
  },
  {
    href: "/json-to-schema",
    name: "JSON to Schema",
    heading: "JSON to JSON Schema Generator",
    summary:
      "Turn a JSON sample into a draft 2020-12 schema: required keys, nullable unions and nested $defs.",
    description:
      "Generate a JSON Schema from a JSON sample online for free. Draft 2020-12, required keys, nullable unions and nested $defs.",
    category: "JSON",
  },
];

export const PLANNED_TOOLS: Array<{ name: string; summary: string }> = [];

export const TOOL_CATEGORIES: Array<{
  name: ToolCategory;
  description: string;
}> = [
  {
    name: "JSON",
    description:
      "Inspect, clean up and debug JSON payloads. All processing runs locally in the browser tab.",
  },
];

export const RELATED_TOOL_HREFS: Record<string, string[]> = {
  "/json-viewer": [
    "/json-formatter",
    "/json-validator",
    "/json-repair",
    "/json-minifier",
  ],
  "/json-repair": [
    "/json-validator",
    "/json-formatter",
    "/json-escape",
    "/json-to-schema",
  ],
  "/json-formatter": [
    "/json-viewer",
    "/json-validator",
    "/json-minifier",
    "/json-repair",
  ],
  "/json-validator": [
    "/json-repair",
    "/json-formatter",
    "/json-to-schema",
    "/json-escape",
  ],
  "/json-minifier": [
    "/json-formatter",
    "/json-validator",
    "/json-diff",
    "/json-escape",
  ],
  "/json-diff": [
    "/json-formatter",
    "/json-validator",
    "/json-minifier",
    "/json-to-yaml",
  ],
  "/json-escape": [
    "/json-validator",
    "/json-repair",
    "/json-formatter",
    "/json-minifier",
  ],
  "/json-to-csv": [
    "/csv-to-json",
    "/json-formatter",
    "/json-to-yaml",
    "/json-to-typescript",
  ],
  "/csv-to-json": [
    "/json-to-csv",
    "/json-validator",
    "/json-formatter",
    "/json-to-schema",
  ],
  "/json-to-yaml": [
    "/json-formatter",
    "/json-validator",
    "/json-to-csv",
    "/json-to-schema",
  ],
  "/json-to-typescript": [
    "/json-to-schema",
    "/json-to-go",
    "/json-to-python",
    "/json-to-java",
  ],
  "/json-to-go": [
    "/json-to-typescript",
    "/json-to-java",
    "/json-to-csharp",
    "/json-to-schema",
  ],
  "/json-to-java": [
    "/json-to-csharp",
    "/json-to-go",
    "/json-to-typescript",
    "/json-to-python",
  ],
  "/json-to-csharp": [
    "/json-to-java",
    "/json-to-go",
    "/json-to-typescript",
    "/json-to-python",
  ],
  "/json-to-python": [
    "/json-to-typescript",
    "/json-to-schema",
    "/json-to-go",
    "/json-to-java",
  ],
  "/json-to-schema": [
    "/json-validator",
    "/json-to-typescript",
    "/json-to-python",
    "/json-to-go",
  ],
};

export function getToolByHref(href: string): ToolDefinition | undefined {
  return TOOLS.find((tool) => tool.href === href);
}

/** Return up to four contextually related tools for a given tool route. */
export function getRelatedTools(currentHref: string): ToolDefinition[] {
  const mapped = RELATED_TOOL_HREFS[currentHref];
  if (mapped) {
    const resolved = mapped
      .map((href) => getToolByHref(href))
      .filter((tool): tool is ToolDefinition => tool !== undefined && tool.href !== currentHref);
    if (resolved.length > 0) return resolved;
  }

  return TOOLS.filter((tool) => tool.href !== currentHref).slice(0, 4);
}
