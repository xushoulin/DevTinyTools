import { describe, expect, it } from "vitest";
import { TOOLS } from "./tools";

describe("TOOLS registry", () => {
  it("keeps meta descriptions inside the snippet limit", () => {
    for (const tool of TOOLS) {
      expect(tool.description.length).toBeLessThanOrEqual(160);
      expect(tool.description.length).toBeGreaterThan(50);
    }
  });
});
