"use client";

import { useMemo, useState } from "react";

import { buttonClass } from "@/components/ui/button";
import { JsonTextArea } from "@/components/ui/json-textarea";
import { Notice } from "@/components/ui/notice";
import { copyText } from "@/lib/clipboard";
import { downloadTextFile } from "@/lib/download";
import { SCHEMA_EXAMPLE } from "@/lib/examples";
import { formatBytes, formatCount, parseJson, utf8ByteLength } from "@/lib/json-utils";
import { inferType } from "@/lib/type-infer";
import { emitJsonSchema } from "@/lib/schema-emit";
import { useProUnlocked } from "@/lib/license";
import {
  TYPE_FREE_CHAR_LIMIT,
  TYPE_PRO_CHAR_LIMIT,
  getProCheckoutUrl,
} from "@/lib/pro";

interface Status {
  tone: "success" | "error" | "info";
  title: string;
  detail?: string;
}

export function JsonToSchemaTool() {
  const [input, setInput] = useState("");
  const [rootName, setRootName] = useState("Root");
  const [indent, setIndent] = useState<2 | 4>(2);
  const [rejectUnknown, setRejectUnknown] = useState(true);
  const [status, setStatus] = useState<Status | null>(null);

  const checkoutUrl = getProCheckoutUrl();
  const proActive = useProUnlocked();
  const limit = !checkoutUrl || proActive ? TYPE_PRO_CHAR_LIMIT : TYPE_FREE_CHAR_LIMIT;
  const overLimit = input.length > limit;

  const compiled = useMemo(() => {
    if (!input.trim() || overLimit) return null;
    const parsed = parseJson(input);
    if (!parsed.ok) return { ok: false as const, error: parsed.error };
    const inferred = inferType(parsed.value);
    const result = emitJsonSchema(inferred, {
      rootName,
      indent,
      additionalProperties: rejectUnknown,
    });
    return { ok: true as const, result, isArray: Array.isArray(parsed.value) };
  }, [input, rootName, indent, rejectUnknown, overLimit]);

  const output = compiled?.ok ? compiled.result.code : "";
  const inputBytes = input.length > 0 ? utf8ByteLength(input) : null;
  const outputBytes = output.length > 0 ? utf8ByteLength(output) : null;

  function handleExample() {
    setInput(SCHEMA_EXAMPLE);
    setRootName("User");
    setStatus({
      tone: "info",
      title: "Example loaded",
      detail:
        "Two user records that disagree. The second omits avatarUrl and has a null lastSeenAt, so the schema marks the key optional and the value nullable.",
    });
  }

  function handleClear() {
    setInput("");
    setStatus({ tone: "info", title: "Cleared", detail: "The editor and the schema are now empty." });
  }

  async function handleCopy() {
    if (!output) {
      setStatus({
        tone: "error",
        title: "Nothing to copy",
        detail: compiled?.ok ? "Paste a JSON document first." : "Fix the error on the left first.",
      });
      return;
    }
    const copied = await copyText(output);
    setStatus(
      copied
        ? {
            tone: "success",
            title: "Copied",
            detail: `${formatCount(output.length)} characters are on your clipboard.`,
          }
        : {
            tone: "error",
            title: "Copy was blocked",
            detail:
              "Your browser did not allow clipboard access. Select the output and press ⌘/Ctrl + C instead.",
          },
    );
  }

  function handleDownload() {
    if (!output) {
      setStatus({
        tone: "error",
        title: "Nothing to download",
        detail: compiled?.ok ? "Paste a JSON document first." : "Fix the error on the left first.",
      });
      return;
    }
    const base = rootName.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-") || "schema";
    const result = downloadTextFile(output, `${base}.schema.json`);
    setStatus(
      result.ok
        ? { tone: "success", title: "Download started", detail: `Saved as ${result.filename}.` }
        : {
            tone: "error",
            title: "Download failed",
            detail:
              "Your browser blocked the download. Copy the schema into a file of the right extension instead.",
          },
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-3">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={handleExample} className={buttonClass("secondary")}>
            Load example
          </button>
          <button type="button" onClick={handleClear} className={buttonClass("ghost")}>
            Clear
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-100 pt-3 text-[13px] text-slate-700">
          <label className="flex items-center gap-2">
            <span className="text-slate-500">Schema title</span>
            <input
              type="text"
              value={rootName}
              onChange={(event) => setRootName(event.target.value)}
              spellCheck={false}
              className="w-32 rounded border border-slate-300 bg-white px-2 py-1 font-mono text-[12px] text-slate-800"
            />
          </label>

          <label className="flex items-center gap-2">
            <span className="text-slate-500">Indent</span>
            <select
              value={indent}
              onChange={(event) => setIndent(Number(event.target.value) === 4 ? 4 : 2)}
              className="rounded border border-slate-300 bg-white px-2 py-1 text-[13px] text-slate-800"
            >
              <option value={2}>2 spaces</option>
              <option value={4}>4 spaces</option>
            </select>
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={rejectUnknown}
              onChange={(event) => setRejectUnknown(event.target.checked)}
              className="h-3.5 w-3.5 accent-slate-800"
            />
            <span className="text-slate-500">Reject unknown keys</span>
          </label>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <JsonTextArea
          id="schema-input"
          label="JSON sample"
          value={input}
          onChange={setInput}
          invalid={Boolean(compiled && !compiled.ok)}
          bodyClassName="h-[300px] lg:h-[440px]"
          placeholder={'Paste a JSON object or array.\n\n[{ "id": 1, "name": "Ada" }]'}
          meta={<span className="tabular-nums">{formatCount(input.length)} chars</span>}
        />

        <JsonTextArea
          id="schema-output"
          label="JSON Schema (draft 2020-12)"
          value={output}
          readOnly
          bodyClassName="h-[300px] lg:h-[440px]"
          placeholder="The schema appears here as you type."
          meta={
            compiled?.ok ? (
              <span className="tabular-nums">
                {formatCount(compiled.result.typeCount)} types · {formatCount(compiled.result.lineCount)} lines
              </span>
            ) : (
              <span className="tabular-nums">0 types</span>
            )
          }
          actions={
            <span className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="rounded border border-slate-700 px-2 py-0.5 text-[11px] text-slate-200 hover:bg-slate-800"
              >
                Copy
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="rounded border border-slate-700 px-2 py-0.5 text-[11px] text-slate-200 hover:bg-slate-800"
              >
                Download
              </button>
            </span>
          }
        />
      </div>

      {inputBytes !== null && outputBytes !== null && compiled?.ok ? (
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 sm:grid-cols-4">
          <StatCell label="Input" value={formatCount(input.length)} hint={`${formatBytes(inputBytes)} in UTF-8`} />
          <StatCell label="Schema" value={formatCount(output.length)} hint={`${formatBytes(outputBytes)} in UTF-8`} />
          <StatCell
            label="Named types"
            value={formatCount(compiled.result.typeCount)}
            hint="root plus nested $defs"
          />
          <StatCell
            label="Sample"
            value={compiled.isArray ? "Array" : "Object"}
            hint={compiled.isArray ? "every element merged" : "one object sampled"}
          />
        </dl>
      ) : null}

      <div aria-live="polite" className="space-y-3">
        {overLimit ? (
          <Notice tone="info" title={`This sample is ${formatCount(input.length)} characters`}>
            <p>
              {checkoutUrl && !proActive
                ? `Free schema generation covers up to ${formatCount(TYPE_FREE_CHAR_LIMIT)} characters. DevTinyTools Pro raises the cap to ${formatCount(TYPE_PRO_CHAR_LIMIT)}, or paste a smaller representative sample.`
                : `Schema generation covers up to ${formatCount(limit)} characters per document. Paste a smaller sample — a schema only needs the shape, not every record.`}
            </p>
          </Notice>
        ) : null}

        {compiled && !compiled.ok ? (
          <Notice tone="error" title="Not valid JSON">
            <p>
              <code className="font-mono text-[12px] text-slate-800">{compiled.error.message}</code>
            </p>
            {compiled.error.line ? (
              <p className="mt-2">The parser pointed at line {compiled.error.line}.</p>
            ) : null}
          </Notice>
        ) : null}

        {status ? (
          <Notice tone={status.tone} title={status.title}>
            {status.detail ? <p>{status.detail}</p> : null}
          </Notice>
        ) : null}
      </div>

      <p className="border-t border-slate-200 pt-3 text-xs text-slate-500">
        Inference and schema emission run here in the tab — the JSON you paste never leaves the
        browser. A sample describes what it saw: keys absent from every record cannot be marked
        required, and a field can still be absent in the next response.
      </p>
    </div>
  );
}

function StatCell({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="bg-white px-4 py-3">
      <dt className="text-[11px] uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="mt-0.5 font-mono text-base text-slate-900">{value}</dd>
      <dd className="text-[11px] text-slate-400">{hint}</dd>
    </div>
  );
}
