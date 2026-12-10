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

/** Shared collapsible renderer for parsed JSON values. */
export function JsonTree({ value }: { value: unknown }) {
  return <JsonNode name="$" value={value} />;
}
