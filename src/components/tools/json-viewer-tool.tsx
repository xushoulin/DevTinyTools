"use client";

import { useMemo, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { JsonErrorPanel } from "@/components/ui/json-error-panel";
import { JsonTextArea } from "@/components/ui/json-textarea";
import { trackEvent } from "@/lib/analytics";
import { FORMATTER_EXAMPLE } from "@/lib/examples";
import { formatCount, parseJson, utf8ByteLength, type JsonErrorInfo } from "@/lib/json-utils";

interface Status {
  tone: "success" | "error" | "info";
  title: string;
  detail?: string;
}

function displayKey(key: string): string {
  return /^[A-Za-z_$][\w$]*$/.test(key) ? key : JSON.stringify(key);
}

function JsonNode({ name, value }: { name: string; value: unknown }) {
  if (value === null) {
    return (
      <div className="py-0.5 font-mono text-[12px]">
        <span className="text-slate-500">{displayKey(name)}:</span>{" "}
        <span className="text-amber-700">null</span>
      </div>
    );
  }

  if (Array.isArray(value)) {
    return (
      <details className="py-0.5" open={name === "$"}>
        <summary className="cursor-pointer font-mono text-[12px] text-slate-800">
          {displayKey(name)} <span className="text-slate-400">[{value.length}]</span>
        </summary>
        <div className="ml-4 border-l border-slate-200 pl-3">
          {value.map((item, index) => (
            <JsonNode key={index} name={String(index)} value={item} />
          ))}
        </div>
      </details>
    );
  }

  if (typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>);
    return (
      <details className="py-0.5" open={name === "$"}>
        <summary className="cursor-pointer font-mono text-[12px] text-slate-800">
          {displayKey(name)} <span className="text-slate-400">{"{"}{entries.length}{"}"}</span>
        </summary>
        <div className="ml-4 border-l border-slate-200 pl-3">
          {entries.map(([key, item]) => (
            <JsonNode key={key} name={key} value={item} />
          ))}
        </div>
      </details>
    );
  }

  const className =
    typeof value === "string"
      ? "text-emerald-700"
      : typeof value === "number"
        ? "text-blue-700"
        : "text-violet-700";

  return (
    <div className="py-0.5 font-mono text-[12px]">
      <span className="text-slate-500">{displayKey(name)}:</span>{" "}
      <span className={className}>{typeof value === "string" ? JSON.stringify(value) : String(value)}</span>
    </div>
  );
}

export function JsonViewerTool() {
  const [input, setInput] = useState("");
  const [viewed, setViewed] = useState<unknown | null>(null);
  const [error, setError] = useState<JsonErrorInfo | null>(null);
  const [status, setStatus] = useState<Status | null>(null);

  const stats = useMemo(() => {
    if (!input) return null;
    const lines = input.split("\n").length;
    return { chars: input.length, bytes: utf8ByteLength(input), lines };
  }, [input]);

  function handleView() {
    const parsed = parseJson(input);
    if (!parsed.ok) {
      setError(parsed.error);
      setViewed(null);
      setStatus({
        tone: "error",
        title: "This JSON could not be viewed",
        detail: "Fix the syntax error below, then try again.",
      });
      return;
    }
    setError(null);
    setViewed(parsed.value);
    trackEvent("viewer_success", { input_chars: input.length });
    setStatus({
      tone: "success",
      title: "JSON parsed",
      detail: "Expand or collapse each object and array in the tree below.",
    });
  }

  function handleExample() {
    setInput(FORMATTER_EXAMPLE);
    setViewed(null);
    setError(null);
    setStatus({ tone: "info", title: "Example loaded", detail: "Press View JSON to build the tree." });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={handleView} className={buttonClass("primary")}>
          View JSON
        </button>
        <button type="button" onClick={handleExample} className={buttonClass("secondary")}>
          Load example
        </button>
        {stats ? (
          <span className="text-xs text-slate-500">
            {formatCount(stats.chars)} chars · {formatCount(stats.bytes)} B · {formatCount(stats.lines)} lines
          </span>
        ) : null}
      </div>

      <JsonTextArea
        id="viewer-input"
        label="JSON"
        value={input}
        onChange={setInput}
        placeholder='Paste JSON here, then press "View JSON".'
      />

      {status ? <p className={`text-[13px] ${status.tone === "error" ? "text-red-700" : "text-slate-600"}`}>{status.title}{status.detail ? ` — ${status.detail}` : ""}</p> : null}
      {error ? <JsonErrorPanel error={error} /> : null}

      {viewed !== null ? (
        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-4">
          <JsonNode name="$" value={viewed} />
        </div>
      ) : null}
    </div>
  );
}
