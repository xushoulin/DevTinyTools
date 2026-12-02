"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { AD_SLOTS, ADSENSE_CLIENT, isSlotActive, type AdSlotKey } from "@/lib/ads";

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

/**
 * Reserved advertising region.
 *
 * Renders nothing at all unless the slot has a configured ad unit id (see
 * `src/lib/ads.ts`), so an unconfigured site never shows an empty box. The
 * component is intentionally excluded from the tool panes: it sits below the
 * tool, between content sections, or above the footer.
 */
export function AdSlot({ slot, className = "" }: { slot: AdSlotKey; className?: string }) {
  const pathname = usePathname() ?? "/";
  const insRef = useRef<HTMLModElement>(null);
  const active = isSlotActive(slot);
  const definition = AD_SLOTS[slot];

  useEffect(() => {
    if (!active) return;
    const el = insRef.current;
    if (!el || el.dataset.adsbygoogleStatus) return;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense queue errors when blocked by extensions or offline.
    }
  }, [active, pathname, definition.slotId]);

  if (!active) return null;

  return (
    <aside
      key={pathname}
      aria-label={definition.label}
      className={`my-10 flex flex-col items-center gap-2 ${className}`}
    >
      <span className="text-[10px] uppercase tracking-wider text-slate-400">
        {definition.label}
      </span>
      <ins
        ref={insRef}
        className="adsbygoogle block w-full max-w-3xl"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={definition.slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
