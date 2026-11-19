/**
 * Conservative JSON repair.
 *
 * The rule that governs this module: repair only changes that can be stated
 * plainly and defended. Every edit is recorded with a short explanation, and
 * the result is never returned unless a strict `JSON.parse` accepts it. That
 * makes it impossible for a repair to silently invent a value or hand back
 * text that still fails to parse.
 *
 * No network requests, no storage, no logging of user input.
 */

import {
  MAX_INPUT_CHARS,
  parseJson,
  type JsonErrorInfo,
} from "./json-utils";

export type RepairKind =
  | "bom"
  | "fence"
  | "prose"
  | "comment"
  | "smart-quote"
  | "single-quote-string"
  | "unquoted-key"
  | "python-literal"
  | "non-finite-number"
  | "trailing-comma"
  | "unclosed-string"
  | "unclosed-brace"
  | "unclosed-bracket";

export interface RepairChange {
  kind: RepairKind;
  /** 1-based line in the pasted text, approximate when wrappers were removed. */
  line: number;
  /** Short, plain-English description shown verbatim in the report. */
  description: string;
  /** The offending snippet, shortened for display. */
  sample: string;
}

export type RepairState = "already-valid" | "repaired" | "unrepaired";

export interface RepairOutcome {
  state: RepairState;
  /** Repaired text, or the input unchanged when it was already valid. */
  output: string;
  changes: RepairChange[];
  /** Set only when the text could not be repaired. */
  error: JsonErrorInfo | null;
}

const LEFT_DOUBLE = "\u201c";
const RIGHT_DOUBLE = "\u201d";
const SMART_DOUBLE = /[\u201c\u201d]/;
const SMART_SINGLE = /[\u2018\u2019]/;
const WHITESPACE = /\s/;
const IDENTIFIER = /^[A-Za-z_$][A-Za-z0-9_$\-]*/;

function shorten(value: string, max = 42): string {
  const collapsed = value.replace(/\s+/g, " ").trim();
  return collapsed.length <= max ? collapsed : `${collapsed.slice(0, max)}…`;
}

function lineAt(text: string, index: number): number {
  let line = 1;
  for (let i = 0; i < index && i < text.length; i += 1) {
    if (text.charCodeAt(i) === 10) line += 1;
  }
  return line;
}

function makeChange(
  text: string,
  index: number,
  kind: RepairKind,
  description: string,
  sample: string,
): RepairChange {
  return {
    kind,
    line: lineAt(text, index),
    description,
    sample: shorten(sample),
  };
}

/* -------------------------------------------------------------------------- */
/* Stage 1 — extract the document from around wrappers                         */
/* -------------------------------------------------------------------------- */

interface ExtractResult {
  text: string;
  changes: RepairChange[];
  /** Characters removed from the front, used to keep reported lines honest. */
  leadingOffset: number;
}

/**
 * Remove a UTF-8 BOM, a markdown code fence, and prose written before or after
 * the document. These are the three things an LLM adds most often, and none of
 * them can be confused with part of a valid JSON document.
 */
function extractDocument(input: string): ExtractResult {
  let text = input;
  const changes: RepairChange[] = [];
  let leadingOffset = 0;

  if (text.charCodeAt(0) === 0xfeff) {
    text = text.slice(1);
    leadingOffset += 1;
    changes.push(
      makeChange(input, 0, "bom", "Removed a byte order mark at the start.", "﻿"),
    );
  }

  let trimmed = text.trim();
  if (trimmed !== text) leadingOffset += text.indexOf(trimmed);

  const fence = trimmed.match(
    /^```(?:json|jsonc|javascript|js|text)?[ \t]*\r?\n([\s\S]*?)\r?\n?```[ \t]*$/i,
  );
  if (fence) {
    const before = trimmed.indexOf(fence[1]);
    leadingOffset += before;
    trimmed = fence[1].trim();
    changes.push(
      makeChange(
        input,
        leadingOffset,
        "fence",
        "Removed the markdown code fence around the document.",
        "```json … ```",
      ),
    );
  }

  const firstStructural = trimmed.search(/[{[]/);
  if (firstStructural > 0) {
    const prefix = trimmed.slice(0, firstStructural);
    if (!/[}\]]/.test(prefix)) {
      leadingOffset += firstStructural;
      trimmed = trimmed.slice(firstStructural).trim();
      changes.push(
        makeChange(
          input,
          leadingOffset - firstStructural,
          "prose",
          "Removed text written before the JSON document.",
          prefix,
        ),
      );
    }
  }

  const lastStructural = Math.max(
    trimmed.lastIndexOf("}"),
    trimmed.lastIndexOf("]"),
  );
  if (lastStructural >= 0 && lastStructural < trimmed.length - 1) {
    const suffix = trimmed.slice(lastStructural + 1);
    if (!/[{[]/.test(suffix)) {
      changes.push(
        makeChange(
          input,
          leadingOffset + lastStructural + 1,
          "prose",
          "Removed text written after the JSON document.",
          suffix,
        ),
      );
      trimmed = trimmed.slice(0, lastStructural + 1);
    }
  }

  return { text: trimmed, changes, leadingOffset };
}

/* -------------------------------------------------------------------------- */
/* Stage 2 — scan and rewrite, tracking string boundaries                      */
/* -------------------------------------------------------------------------- */

type ScanState = "out" | "double" | "single";

interface ScanResult {
  text: string;
  changes: RepairChange[];
  endState: ScanState;
  /** Brackets opened but not closed, in the order they need closing. */
  pendingClosers: string[];
}

function scanAndRewrite(document: string, leadingOffset: number): ScanResult {
  let out = "";
  const changes: RepairChange[] = [];
  let state: ScanState = "out";
  const pendingClosers: string[] = [];
  let expectKey = false;

  // Reported lines refer to the pasted text; document indices are shifted by
  // whatever stage 1 removed from the front.
  const noteWithOffset = (
    index: number,
    kind: RepairKind,
    description: string,
    sample: string,
  ) => {
    changes.push({
      ...makeChange(document, index, kind, description, sample),
      line: lineAt(document, Math.max(0, index - leadingOffset)),
    });
  };

  const i = { value: 0 };
  const n = document.length;

  while (i.value < n) {
    const index = i.value;
    const c = document[index];

    /* ---- inside a double-quoted string -------------------------------- */
    if (state === "double") {
      if (c === "\\") {
        out += c;
        if (index + 1 < n) out += document[index + 1];
        i.value += index + 1 < n ? 2 : 1;
        continue;
      }
      if (c === '"' || c === RIGHT_DOUBLE) {
        state = "out";
        expectKey = false;
        out += c === RIGHT_DOUBLE ? '"' : c;
        if (c === RIGHT_DOUBLE) {
          noteWithOffset(index, "smart-quote", "Turned a curly double quote into a straight one.", c);
        }
        i.value += 1;
        continue;
      }
      if (c === LEFT_DOUBLE) {
        out += '\\"';
        noteWithOffset(index, "smart-quote", "Turned a curly double quote into a straight one inside a string.", c);
        i.value += 1;
        continue;
      }
      if (SMART_SINGLE.test(c)) {
        out += "'";
        noteWithOffset(index, "smart-quote", "Turned a curly apostrophe into a straight one inside a string.", c);
        i.value += 1;
        continue;
      }
      if (c === "\n" || c === "\r" || c === "\t") {
        const escaped = c === "\n" ? "\\n" : c === "\r" ? "\\r" : "\\t";
        out += escaped;
        noteWithOffset(index, "unclosed-string", "Escaped a control character that was inside a string.", shorten(c));
        i.value += 1;
        continue;
      }
      out += c;
      i.value += 1;
      continue;
    }

    /* ---- inside a single-quoted string (non-standard) ------------------ */
    if (state === "single") {
      if (c === "\\") {
        const next = document[index + 1];
        if (next === "'") {
          out += "'";
          i.value += 2;
        } else if (next === '"') {
          out += '\\"';
          i.value += 2;
        } else if (next === undefined) {
          out += "\\\\";
          i.value += 1;
        } else {
          out += c + next;
          i.value += 2;
        }
        continue;
      }
      if (c === "'") {
        state = "out";
        expectKey = false;
        out += '"';
        i.value += 1;
        continue;
      }
      if (c === '"') {
        out += '\\"';
        noteWithOffset(index, "single-quote-string", "Escaped a double quote inside a single-quoted string.", c);
        i.value += 1;
        continue;
      }
      if (SMART_DOUBLE.test(c) || SMART_SINGLE.test(c)) {
        out += "'";
        noteWithOffset(index, "smart-quote", "Turned a curly quote into a straight apostrophe inside a string.", c);
        i.value += 1;
        continue;
      }
      if (c === "\n" || c === "\r" || c === "\t") {
        const escaped = c === "\n" ? "\\n" : c === "\r" ? "\\r" : "\\t";
        out += escaped;
        i.value += 1;
        continue;
      }
      out += c;
      i.value += 1;
      continue;
    }

    /* ---- outside any string ------------------------------------------- */
    if (c === "/" && document[index + 1] === "/") {
      let j = index + 2;
      while (j < n && document[j] !== "\n" && document[j] !== "\r") j += 1;
      noteWithOffset(index, "comment", "Removed a line comment.", document.slice(index, j));
      i.value = j;
      continue;
    }

    if (c === "/" && document[index + 1] === "*") {
      const close = document.indexOf("*/", index + 2);
      const j = close < 0 ? n : close + 2;
      noteWithOffset(index, "comment", "Removed a block comment.", document.slice(index, j));
      i.value = j;
      continue;
    }

    if (c === '"') {
      state = "double";
      out += c;
      i.value += 1;
      continue;
    }

    if (c === "'" || SMART_SINGLE.test(c)) {
      state = "single";
      out += '"';
      noteWithOffset(index, "single-quote-string", "Replaced a single-quoted string with a double-quoted one.", c);
      i.value += 1;
      continue;
    }

    if (c === '"' || c === LEFT_DOUBLE) {
      state = "double";
      out += '"';
      if (c === LEFT_DOUBLE) {
        noteWithOffset(index, "smart-quote", "Turned a curly double quote into a straight one.", c);
      }
      i.value += 1;
      continue;
    }

    if (c === "{" || c === "[") {
      pendingClosers.push(c === "{" ? "}" : "]");
      out += c;
      expectKey = c === "{";
      i.value += 1;
      continue;
    }

    if (c === "}" || c === "]") {
      if (pendingClosers.length > 0 && pendingClosers[pendingClosers.length - 1] === c) {
        pendingClosers.pop();
      }
      out += c;
      expectKey = false;
      i.value += 1;
      continue;
    }

    if (c === ":") {
      out += c;
      expectKey = false;
      i.value += 1;
      continue;
    }

    if (c === ",") {
      let j = index + 1;
      while (j < n && WHITESPACE.test(document[j])) j += 1;
      if (document[j] === "}" || document[j] === "]") {
        noteWithOffset(index, "trailing-comma", "Removed a comma before a closing bracket.", ",");
        i.value += 1;
        continue;
      }
      out += c;
      expectKey = true;
      i.value += 1;
      continue;
    }

    if (WHITESPACE.test(c)) {
      out += c;
      i.value += 1;
      continue;
    }

    if (document.startsWith("-Infinity", index)) {
      out += "null";
      noteWithOffset(index, "non-finite-number", "Replaced -Infinity with null, since JSON has no such value.", "-Infinity");
      i.value += 9;
      continue;
    }

    const identifier = IDENTIFIER.exec(document.slice(index));
    if (identifier) {
      const word = identifier[0];
      let j = index + word.length;
      while (j < n && WHITESPACE.test(document[j])) j += 1;

      if (expectKey && document[j] === ":") {
        out += `"${word}"`;
        noteWithOffset(index, "unquoted-key", "Put double quotes around a property name.", word);
        expectKey = false;
        i.value += word.length;
        continue;
      }

      if (word === "True" || word === "False" || word === "None") {
        const replacement = word === "None" ? "null" : word.toLowerCase();
        out += replacement;
        noteWithOffset(index, "python-literal", `Changed the Python literal ${word} to ${replacement}.`, word);
        i.value += word.length;
        continue;
      }

      if (word === "NaN" || word === "Infinity") {
        out += "null";
        noteWithOffset(index, "non-finite-number", `Replaced ${word} with null, since JSON has no such value.`, word);
        i.value += word.length;
        continue;
      }

      out += word;
      i.value += word.length;
      continue;
    }

    out += c;
    i.value += 1;
  }

  return { text: out, changes, endState: state, pendingClosers };
}

/* -------------------------------------------------------------------------- */
/* Stage 3 — close what a truncated document left open                         */
/* -------------------------------------------------------------------------- */

function closeTruncation(scan: ScanResult, leadingOffset: number): ScanResult {
  const changes = scan.changes;
  let text = scan.text;

  const closeString = (kind: RepairKind, description: string) => {
    text += '"';
    changes.push({
      ...makeChange(text, Math.max(0, text.length - leadingOffset - 1), kind, description, "…"),
    });
  };

  if (scan.endState === "double" || scan.endState === "single") {
    closeString(
      "unclosed-string",
      "Closed a string that ended without a closing quote.",
    );
  }

  const closers = [...scan.pendingClosers].reverse();
  for (const closer of closers) {
    text += closer;
    const kind: RepairKind = closer === "}" ? "unclosed-brace" : "unclosed-bracket";
    changes.push({
      ...makeChange(text, Math.max(0, text.length - leadingOffset - 1), kind,
        `Added a missing ${closer} at the end of the document.`, closer),
    });
  }

  return { ...scan, text, changes };
}

/* -------------------------------------------------------------------------- */
/* Public entry point                                                          */
/* -------------------------------------------------------------------------- */

/**
 * Repair a JSON document without ever uploading it.
 *
 * Valid input is returned untouched. Invalid input goes through extraction,
 * a boundary-aware scan and truncation repair, then must pass a strict parse
 * before it is returned as `repaired`.
 */
export function repairJson(input: string): RepairOutcome {
  const first = parseJson(input);
  if (first.ok) {
    return { state: "already-valid", output: input, changes: [], error: null };
  }
  if (first.error.kind === "too-large") {
    return {
      state: "unrepaired",
      output: input,
      changes: [],
      error: first.error,
    };
  }

  const extracted = extractDocument(input);
  const scanned = scanAndRewrite(extracted.text, extracted.leadingOffset);
  const closed = closeTruncation(scanned, extracted.leadingOffset);

  const changes = [...extracted.changes, ...closed.changes];
  const final = parseJson(closed.text);

  if (final.ok) {
    return { state: "repaired", output: closed.text, changes, error: null };
  }

  // Repairs that did not reach a valid document are still worth showing, but
  // the output is not presented as usable JSON.
  return {
    state: "unrepaired",
    output: closed.text,
    changes,
    error: final.error,
  };
}

/** True when a repair changed anything at all. */
export function hasRepairs(outcome: RepairOutcome): boolean {
  return outcome.changes.length > 0;
}

/** The input length above which repair refuses to run. */
export const REPAIR_INPUT_LIMIT = MAX_INPUT_CHARS;
