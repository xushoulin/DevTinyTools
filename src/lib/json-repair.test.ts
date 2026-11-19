import { describe, expect, it } from "vitest";

import { repairJson, type RepairKind } from "./json-repair";

function kindsOf(result: ReturnType<typeof repairJson>): RepairKind[] {
  return result.changes.map((change) => change.kind);
}

describe("repairJson", () => {
  it("returns valid input untouched", () => {
    const input = '{"name":"Ada","ok":true,"n":3}';
    const result = repairJson(input);
    expect(result.state).toBe("already-valid");
    expect(result.output).toBe(input);
    expect(result.changes).toEqual([]);
  });

  it("repairs trailing commas in objects and arrays", () => {
    const result = repairJson('{"a":1,"b":[1,2,],}');
    expect(result.state).toBe("repaired");
    expect(result.output).toBe('{"a":1,"b":[1,2]}');
    expect(kindsOf(result)).toContain("trailing-comma");
  });

  it("converts Python literals to JSON values", () => {
    const result = repairJson('{"ok":True,"missing":None,"no":False}');
    expect(result.state).toBe("repaired");
    expect(result.output).toBe('{"ok":true,"missing":null,"no":false}');
    expect(kindsOf(result)).toContain("python-literal");
  });

  it("does not rewrite Python literals inside strings", () => {
    const result = repairJson('{"text":"True None False"}');
    expect(result.state).toBe("already-valid");
    expect(result.output).toBe('{"text":"True None False"}');
  });

  it("replaces NaN and Infinity with null", () => {
    const result = repairJson('{"a":NaN,"b":Infinity,"c":-Infinity}');
    expect(result.state).toBe("repaired");
    expect(JSON.parse(result.output)).toEqual({ a: null, b: null, c: null });
    expect(kindsOf(result)).toContain("non-finite-number");
  });

  it("converts single-quoted strings and unquoted keys", () => {
    const result = repairJson("{name: 'Ada', city: 'London'}");
    expect(result.state).toBe("repaired");
    expect(JSON.parse(result.output)).toEqual({ name: "Ada", city: "London" });
    expect(kindsOf(result)).toContain("unquoted-key");
    expect(kindsOf(result)).toContain("single-quote-string");
  });

  it("escapes a double quote found inside a single-quoted string", () => {
    const result = repairJson("{'quote': 'she said \"hi\"'}");
    expect(result.state).toBe("repaired");
    expect(JSON.parse(result.output)).toEqual({ quote: 'she said "hi"' });
  });

  it("removes line and block comments", () => {
    const result = repairJson('{\n  // primary key\n  "id": 1,\n  /* note */ "name": "Ada"\n}');
    expect(result.state).toBe("repaired");
    expect(JSON.parse(result.output)).toEqual({ id: 1, name: "Ada" });
    expect(kindsOf(result).filter((kind) => kind === "comment")).toHaveLength(2);
  });

  it("normalises curly quotes", () => {
    const result = repairJson('{\u201cname\u201d: \u201cAda\u201d}');
    expect(result.state).toBe("repaired");
    expect(JSON.parse(result.output)).toEqual({ name: "Ada" });
    expect(kindsOf(result)).toContain("smart-quote");
  });

  it("strips a markdown code fence", () => {
    const result = repairJson('```json\n{"a":1}\n```');
    expect(result.state).toBe("repaired");
    expect(result.output).toBe('{"a":1}');
    expect(kindsOf(result)).toContain("fence");
  });

  it("strips prose before and after the document", () => {
    const result = repairJson('Here is the JSON:\n{"a":1}\nHope this helps.');
    expect(result.state).toBe("repaired");
    expect(result.output).toBe('{"a":1}');
    expect(kindsOf(result).filter((kind) => kind === "prose")).toHaveLength(2);
  });

  it("removes a byte order mark", () => {
    const result = repairJson('\ufeff{"a":1}');
    expect(result.state).toBe("repaired");
    expect(result.output).toBe('{"a":1}');
    expect(kindsOf(result)).toContain("bom");
  });

  it("closes a truncated object", () => {
    const result = repairJson('{"id":1,"name":"Ada"');
    expect(result.state).toBe("repaired");
    expect(JSON.parse(result.output)).toEqual({ id: 1, name: "Ada" });
    expect(kindsOf(result)).toContain("unclosed-brace");
  });

  it("closes nested arrays and objects left open", () => {
    const result = repairJson('{"items":[{"sku":"A"}');
    expect(result.state).toBe("repaired");
    expect(JSON.parse(result.output)).toEqual({ items: [{ sku: "A" }] });
    expect(kindsOf(result)).toContain("unclosed-bracket");
    expect(kindsOf(result)).toContain("unclosed-brace");
  });

  it("closes a string cut off mid-token", () => {
    const result = repairJson('{"name":"Ada Lovelace');
    expect(result.state).toBe("repaired");
    expect(JSON.parse(result.output)).toEqual({ name: "Ada Lovelace" });
    expect(kindsOf(result)).toContain("unclosed-string");
  });

  it("escapes a literal newline inside a string", () => {
    const result = repairJson('{"text":"line one\nline two"}');
    expect(result.state).toBe("repaired");
    expect(JSON.parse(result.output)).toEqual({ text: "line one\nline two" });
  });

  it("handles a realistic LLM response with several faults at once", () => {
    const input = '```json\n{\n  // parsed response\n  name: \'Ada\',\n  active: True,\n  score: NaN,\n  tags: [\'a\', \'b\',],\n}\n```';
    const result = repairJson(input);
    expect(result.state).toBe("repaired");
    expect(JSON.parse(result.output)).toEqual({
      name: "Ada",
      active: true,
      score: null,
      tags: ["a", "b"],
    });
    expect(result.changes.length).toBeGreaterThan(5);
  });

  it("does not present an unrepairable document as usable", () => {
    const result = repairJson('{"a": 1} trailing garbage { [');
    expect(result.state).toBe("unrepaired");
    expect(result.error).not.toBeNull();
  });

  it("reports a line number for every change", () => {
    const result = repairJson('{\n  a: True,\n}');
    expect(result.state).toBe("repaired");
    for (const change of result.changes) {
      expect(Number.isInteger(change.line)).toBe(true);
      expect(change.line).toBeGreaterThan(0);
      expect(change.description.length).toBeGreaterThan(0);
      expect(change.sample.length).toBeGreaterThan(0);
    }
  });

  it("leaves numeric text untouched", () => {
    const result = repairJson('{"big":9007199254740993,"negative":-12.5,"exp":1e21}');
    expect(result.state).toBe("already-valid");
    expect(result.output).toContain("9007199254740993");
  });
});
