"use client";

import { useMemo, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { JsonErrorPanel } from "@/components/ui/json-error-panel";
import { JsonTextArea } from "@/components/ui/json-textarea";
import { JsonTree } from "@/components/ui/json-tree";
import { trackEvent } from "@/lib/analytics";
import { FORMATTER_EXAMPLE } from "@/lib/examples";
import { formatCount, parseJson, utf8ByteLength, type JsonErrorInfo } from "@/lib/json-utils";

interface Status {
  tone: "success" | "error" | "info";
  title: string;
  detail?: string;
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
          <JsonTree value={viewed} />
        </div>
      ) : null}
    </div>
  );
}
