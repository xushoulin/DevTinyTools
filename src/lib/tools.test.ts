import { describe, expect, it } from "vitest";
import { guidesForTool } from "./guides";
import { RELATED_TOOL_HREFS, TOOLS, getRelatedTools } from "./tools";

describe("TOOLS registry", () => {
  it("keeps meta descriptions inside the snippet limit", () => {
    for (const tool of TOOLS) {
      expect(tool.description.length).toBeLessThanOrEqual(160);
      expect(tool.description.length).toBeGreaterThan(50);
    }
  });

  it("curates four valid related tools for every tool and keeps every tool reachable", () => {
    const validHrefs = new Set(TOOLS.map((tool) => tool.href));
    const inbound = new Set<string>();

    for (const tool of TOOLS) {
      const configured = RELATED_TOOL_HREFS[tool.href];
      expect(configured).toBeDefined();
      expect(configured).toHaveLength(4);
      expect(new Set(configured).size).toBe(4);
      expect(configured).not.toContain(tool.href);

      for (const target of configured) {
        expect(validHrefs.has(target)).toBe(true);
        inbound.add(target);
      }

      const resolved = getRelatedTools(tool.href);
      expect(resolved).toHaveLength(4);
    }

    for (const tool of TOOLS) {
      expect(inbound.has(tool.href)).toBe(true);
    }
  });

  it("links every tool page to at least one guide", () => {
    for (const tool of TOOLS) {
      expect(guidesForTool(tool.href).length).toBeGreaterThan(0);
    }
  });
});
