"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { JsonErrorPanel } from "@/components/ui/json-error-panel";
import { JsonTextArea } from "@/components/ui/json-textarea";
import { JsonTree } from "@/components/ui/json-tree";
import { trackEvent } from "@/lib/analytics";
import { copyText } from "@/lib/clipboard";
import { AI_RESPONSE_EXAMPLE, API_RESPONSE_EXAMPLE } from "@/lib/examples";
import { formatCount, parseJson, utf8ByteLength, type JsonErrorInfo } from "@/lib/json-utils";

type Outcome = "idle" | "html" | "error" | "success";

function looksLikeHtml(value: string): boolean {
  return /^\s*<(?:!doctype\s+html|html|head|body|div|section|main|pre|title|meta|script)/i.test(value);
}

function describeTopLevel(value: unknown): string {
  if (value === null) return "null";
  if (Array.isArray(value)) return `array · ${value.length} item${value.length === 1 ? "" : "s"}`;
  if (typeof value === "object") {
    const count = Object.keys(value as Record<string, unknown>).length;
    return `object · ${count} key${count === 1 ? "" : "s"}`;
  }
  return typeof value;
}

export function ApiResponseInspectorTool() {
  const [input, setInput] = useState("");
  const [outcome, setOutcome] = useState<Outcome>("idle");
  const [value, setValue] = useState<unknown>(null);
  const [error, setError] = useState<JsonErrorInfo | null>(null);
  const [formatted, setFormatted] = useState("");
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    if (!input) return null;
    return {
      chars: input.length,
      bytes: utf8ByteLength(input),
      lines: input.split("\n").length,
    };
  }, [input]);

  function reset() {
    setOutcome("idle");
    setValue(null);
    setError(null);
    setFormatted("");
    setCopied(false);
  }

  function inspect() {
    reset();
    if (looksLikeHtml(input)) {
      setOutcome("html");
      return;
    }

    const parsed = parseJson(input);
    if (!parsed.ok) {
      setOutcome("error");
      setError(parsed.error);
      return;
    }

    setOutcome("success");
    setValue(parsed.value);
    setFormatted(JSON.stringify(parsed.value, null, 2));
    trackEvent("api_inspect_success", { input_chars: input.length });
  }

  function loadExample(kind: "api" | "ai") {
    setInput(kind === "api" ? API_RESPONSE_EXAMPLE : AI_RESPONSE_EXAMPLE);
    reset();
  }

  async function handleCopy() {
    if (!formatted) return;
    const ok = await copyText(formatted);
    setCopied(ok);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={inspect} className={buttonClass("primary")}>
          Inspect response
        </button>
        <button type="button" onClick={() => loadExample("api")} className={buttonClass("secondary")}>
          Load API example
        </button>
        <button type="button" onClick={() => loadExample("ai")} className={buttonClass("secondary")}>
          Load broken AI example
        </button>
        {stats ? (
          <span className="text-xs text-slate-500">
            {formatCount(stats.chars)} chars · {formatCount(stats.bytes)} B · {formatCount(stats.lines)} lines
          </span>
        ) : null}
      </div>

      <JsonTextArea
        id="api-response-input"
        label="Response body"
        value={input}
        onChange={(next) => {
          setInput(next);
          reset();
        }}
        placeholder="Paste the JSON body returned by an API or AI model."
        invalid={outcome === "error" || outcome === "html"}
      />

      {outcome === "html" ? (
        <div className="rounded-md border border-amber-200 bg-amber-50 p-3.5 text-[13px] leading-relaxed text-amber-900">
          <p className="font-medium">This looks like an HTML page, not a JSON response.</p>
          <p className="mt-1">
            Check the request URL, authentication, proxy and status code. Many APIs return a
            login or error page with HTTP 200 when the path is wrong. The guide below explains
            how to confirm it.
          </p>
        </div>
      ) : null}

      {error ? <JsonErrorPanel error={error} /> : null}

      {outcome === "success" ? (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="text-[11px] uppercase tracking-wider text-slate-500">Top level</p>
              <p className="mt-1 text-sm font-medium text-slate-900">{describeTopLevel(value)}</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="text-[11px] uppercase tracking-wider text-slate-500">Size</p>
              <p className="mt-1 text-sm font-medium text-slate-900">
                {stats ? `${formatCount(stats.bytes)} bytes` : "—"}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="text-[11px] uppercase tracking-wider text-slate-500">Processing</p>
              <p className="mt-1 text-sm font-medium text-emerald-700">Local only</p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white p-4">
            <JsonTree value={value} />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={handleCopy} className={buttonClass("secondary")}>
              {copied ? "Copied" : "Copy formatted JSON"}
            </button>
            <Link href="/json-formatter" className={buttonClass("secondary")}>
              Format
            </Link>
            <Link href="/json-to-schema" className={buttonClass("secondary")}>
              Generate schema
            </Link>
            <Link href="/json-to-typescript" className={buttonClass("secondary")}>
              TypeScript types
            </Link>
          </div>
        </>
      ) : null}

      {(outcome === "error" || outcome === "html") && input.trim() ? (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 bg-white p-4">
          <span className="text-sm text-slate-600">Next step:</span>
          <Link href="/json-repair" className={buttonClass("primary", "sm")}>
            Repair JSON
          </Link>
          <Link href="/json-validator" className={buttonClass("secondary", "sm")}>
            Check syntax
          </Link>
        </div>
      ) : null}
    </div>
  );
}
