"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { buttonClass } from "@/components/ui/button";
import { JsonTextArea } from "@/components/ui/json-textarea";
import { Notice } from "@/components/ui/notice";
import { copyText } from "@/lib/clipboard";
import { downloadTextFile, timestampedFilename } from "@/lib/download";
import { REPAIR_EXAMPLE } from "@/lib/examples";
import { getSample } from "@/lib/samples";
import { formatCount, utf8ByteLength } from "@/lib/json-utils";
import {
  repairJson,
  type RepairChange,
  type RepairOutcome,
} from "@/lib/json-repair";

interface Status {
  tone: "success" | "error" | "info";
  title: string;
  detail?: string;
}

const CHANGE_LABELS: Record<RepairChange["kind"], string> = {
  bom: "Byte order mark",
  fence: "Code fence",
  prose: "Surrounding text",
  comment: "Comment",
  "smart-quote": "Curly quote",
  "single-quote-string": "Single quotes",
  "unquoted-key": "Property name",
  "python-literal": "Python value",
  "non-finite-number": "Non-finite number",
  "trailing-comma": "Trailing comma",
  "unclosed-string": "Open string",
  "unclosed-brace": "Open object",
  "unclosed-bracket": "Open array",
};

export function JsonRepairTool() {
  const [input, setInput] = useState("");
  const [outcome, setOutcome] = useState<RepairOutcome | null>(null);
  const [status, setStatus] = useState<Status | null>(null);

  useEffect(() => {
    const name = new URLSearchParams(window.location.search).get("sample");
    if (!name) return;
    const text = getSample("repair", name) ?? REPAIR_EXAMPLE;
    queueMicrotask(() => {
      setInput(text);
      setOutcome(repairJson(text));
    });
  }, []);

  function handleRepair() {
    setStatus(null);
    const next = repairJson(input);
    setOutcome(next);
    if (next.state === "repaired") {
      trackEvent("repair_success", { changes: next.changes.length });
    }
  }

  function handleExample() {
    setInput(REPAIR_EXAMPLE);
    setOutcome(null);
    setStatus({
      tone: "info",
      title: "Loaded a damaged example",
      detail: "It has a fence, a comment, an unquoted key and several other faults.",
    });
  }

  function handleClear() {
    setInput("");
    setOutcome(null);
    setStatus(null);
  }

  function handleUseOutput() {
    if (!outcome || outcome.state !== "repaired") return;
    setInput(outcome.output);
    setOutcome(null);
    setStatus({
      tone: "info",
      title: "Repaired text is now the input",
      detail: "Validate or format it on the next step if you want a second check.",
    });
  }

  async function handleCopy() {
    if (!outcome || outcome.state !== "repaired") return;
    const copied = await copyText(outcome.output);
    setStatus({
      tone: copied ? "success" : "error",
      title: copied ? "Repaired JSON copied" : "Copy was blocked",
      detail: copied
        ? undefined
        : "Select the output and press ⌘/Ctrl + C instead.",
    });
  }

  function handleDownload() {
    if (!outcome || outcome.state !== "repaired") return;
    const result = downloadTextFile(
      outcome.output,
      timestampedFilename("repaired"),
    );
    setStatus({
      tone: result.ok ? "success" : "error",
      title: result.ok ? `Downloaded ${result.filename}` : "Download failed",
    });
  }

  const outputText = outcome?.state === "repaired" ? outcome.output : "";
  const outputBytes = outputText ? utf8ByteLength(outputText) : null;

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-white p-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleRepair}
              disabled={!input.trim()}
              className={buttonClass("primary")}
            >
              Repair JSON
            </button>
            <button
              type="button"
              onClick={handleExample}
              className={buttonClass("secondary")}
            >
              Broken example
            </button>
            <button type="button" onClick={handleClear} className={buttonClass("ghost")}>
              Clear
            </button>
          </div>
          <p className="text-xs text-slate-500">
            Everything runs in this browser tab. Nothing is uploaded.
          </p>
        </div>
      </div>

      <JsonTextArea
        id="repair-input"
        label="Broken JSON"
        value={input}
        onChange={(value) => {
          setInput(value);
          setOutcome(null);
          setStatus(null);
        }}
        bodyClassName="h-[300px] lg:h-[340px]"
        placeholder={'Paste broken JSON, for example:\n\n```json\n{name: \'Ada\', ok: True,}\n```'}
        meta={<span className="tabular-nums">{formatCount(input.length)} chars</span>}
      />

      {status ? (
        <Notice tone={status.tone} title={status.title}>
          {status.detail}
        </Notice>
      ) : null}

      {outcome ? <OutcomePanel outcome={outcome} /> : null}

      {outputText ? (
        <div className="space-y-3">
          <JsonTextArea
            id="repair-output"
            label="Repaired JSON"
            value={outputText}
            readOnly
            bodyClassName="h-[280px] lg:h-[320px]"
            meta={
              <span className="tabular-nums">
                {formatCount(outputText.length)} chars
                {outputBytes !== null ? ` · ${formatCount(outputBytes)} bytes` : ""}
              </span>
            }
          />
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={handleCopy} className={buttonClass("primary")}>
              Copy repaired JSON
            </button>
            <button type="button" onClick={handleDownload} className={buttonClass("secondary")}>
              Download .json
            </button>
            <button type="button" onClick={handleUseOutput} className={buttonClass("ghost")}>
              Use as input
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function OutcomePanel({ outcome }: { outcome: RepairOutcome }) {
  if (outcome.state === "already-valid") {
    return (
      <Notice tone="success" title="Already valid JSON">
        Nothing to repair. This document already passes a strict JSON parse, so it
        was left unchanged.
      </Notice>
    );
  }

  if (outcome.state === "unrepaired") {
    const message = outcome.error?.message ?? "The document could not be repaired.";
    const where =
      outcome.error?.line !== null && outcome.error?.line !== undefined
        ? ` around line ${outcome.error.line}`
        : "";
    return (
      <div className="space-y-3">
        <Notice tone="error" title="Could not repair this document">
          The editor stopped{where}: {message}. Some changes may have been made, but
          none of them are shown as usable output because the result still fails a
          strict parse.
        </Notice>
        {outcome.changes.length > 0 ? (
          <ChangeList changes={outcome.changes} />
        ) : null}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <Notice
        tone="success"
        title={`Repaired with ${outcome.changes.length} change${outcome.changes.length === 1 ? "" : "s"}`}
      >
        The result below parses as strict JSON. Every change is listed so you can
        check nothing important was rewritten.
      </Notice>
      <ChangeList changes={outcome.changes} />
    </div>
  );
}

function ChangeList({ changes }: { changes: RepairChange[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <h3 className="border-b border-slate-200 bg-slate-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
        What changed
      </h3>
      <ul className="divide-y divide-slate-100">
        {changes.map((change, index) => (
          <li key={`${change.kind}-${change.line}-${index}`} className="flex gap-3 px-4 py-2.5">
            <span className="mt-0.5 w-28 shrink-0 text-[11px] font-medium text-slate-500">
              {CHANGE_LABELS[change.kind]}
            </span>
            <span className="min-w-0 flex-1 text-[13px] leading-relaxed text-slate-700">
              {change.description}{" "}
              <span className="text-slate-400">· line {change.line}</span>
              {change.sample ? (
                <code className="mt-1 block break-all rounded bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] text-slate-600">
                  {change.sample}
                </code>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
