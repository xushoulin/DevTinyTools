import { CodeBlock } from "@/components/content-section";

interface WorkedExampleProps {
  input: string;
  output: string;
  takeaway: string;
}

/**
 * A concrete before/after pair for a tool page. The text is deliberately
 * small and hand-checked: an example that needs explaining is not an example.
 */
export function WorkedExample({ input, output, takeaway }: WorkedExampleProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div>
        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          Input
        </p>
        <CodeBlock>{input}</CodeBlock>
      </div>
      <div>
        <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          Output
        </p>
        <CodeBlock>{output}</CodeBlock>
      </div>
      <p className="text-[13px] leading-relaxed text-slate-600 sm:col-span-2">{takeaway}</p>
    </div>
  );
}
