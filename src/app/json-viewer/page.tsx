import { AdSlot } from "@/components/ad-slot";
import { JsonLd } from "@/components/json-ld";
import { RelatedTools } from "@/components/related-tools";
import { ToolPageHeader } from "@/components/tool-page-header";
import { JsonViewerTool } from "@/components/tools/json-viewer-tool";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site";

const PATH = "/json-viewer";

export const metadata = pageMetadata({
  title: "JSON Viewer - View JSON Online Free",
  description:
    "View JSON online as an expandable tree. Parse, inspect nested objects and arrays, and check syntax in your browser. Nothing is uploaded.",
  path: PATH,
});

export default function JsonViewerPage() {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <ToolPageHeader
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Tools", href: "/#tools" },
            { label: "JSON Viewer" },
          ]}
          title="JSON Viewer"
          description="Paste JSON and explore its structure as a collapsible tree. Every value is parsed locally in your browser."
        />

        <div className="mt-6">
          <JsonViewerTool />
        </div>

        <AdSlot slot="toolBelow" />

        <div className="mt-12">
          <RelatedTools current={PATH} />
        </div>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: "JSON Viewer",
          url: absoluteUrl(PATH),
          applicationCategory: "DeveloperApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires JavaScript",
          description:
            "Inspect JSON as an expandable tree in your browser without uploading the document.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          isAccessibleForFree: true,
        }}
      />
    </>
  );
}
