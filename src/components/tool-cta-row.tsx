import { TrackedLink } from "@/components/tracked-link";
import { buttonClass } from "@/components/ui/button";

interface ToolCta {
  href: string;
  label: string;
  primary?: boolean;
}

export function ToolCtaRow({
  guide,
  tools,
}: {
  guide: string;
  tools: ToolCta[];
}) {
  return (
    <div className="mt-4 flex flex-wrap gap-2" data-guide={guide}>
      {tools.map((tool) => (
        <TrackedLink
          key={tool.href}
          href={tool.href}
          className={buttonClass(tool.primary ? "primary" : "secondary", "sm")}
          eventName="guide_tool_click"
          params={{ guide, tool: tool.href }}
        >
          {tool.label}
        </TrackedLink>
      ))}
    </div>
  );
}
