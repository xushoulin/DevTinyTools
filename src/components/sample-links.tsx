import Link from "next/link";

interface SampleLinksProps {
  href: string;
  labels: Array<{ sample: string; label: string }>;
}

/** Visible, copyable example URLs that preload a tool through `?sample=`. */
export function SampleLinks({ href, labels }: SampleLinksProps) {
  return (
    <div className="mt-4">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
        Shareable examples
      </p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {labels.map(({ sample, label }) => (
          <li key={sample}>
            <Link
              href={`${href}?sample=${sample}`}
              className="rounded border border-slate-200 bg-white px-2.5 py-1 text-[12px] text-blue-700 hover:border-blue-300 hover:underline"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
