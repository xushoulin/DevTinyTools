/**
 * Advertising configuration.
 *
 * Two independent switches:
 *
 * - `ADSENSE_PUBLISHER_ID` loads Google's AdSense loader script once in the
 *   page <head> and publishes /ads.txt. This is what AdSense needs in order to
 *   verify site ownership and review the site. It does not display any ad on
 *   its own, because no ad unit is rendered until a slot below is configured.
 * - `ADS_ENABLED` plus a per-slot id turns a reserved region into a real ad
 *   unit. Slot ids come from build-time environment variables, so adding a
 *   unit needs a Vercel redeploy rather than a code change. Regions with no
 *   configured id render nothing, so no empty box is ever shown.
 *
 * To stop serving AdSense entirely, set `ADSENSE_PUBLISHER_ID` to "". The
 * script tag disappears from every page, /ads.txt starts returning 404, and the
 * privacy policy reverts to its "no advertising code" wording automatically —
 * because the policy reads this same constant.
 */

/** Publisher id from AdSense → Account → Settings → Account information. */
export const ADSENSE_PUBLISHER_ID = "pub-2622415797490761";

/** The `ca-` prefixed form used by the loader script and data attributes. */
export const ADSENSE_CLIENT = ADSENSE_PUBLISHER_ID
  ? `ca-${ADSENSE_PUBLISHER_ID}`
  : "";

/** True once a publisher id exists, i.e. the loader script should be emitted. */
export const ADSENSE_SCRIPT_ENABLED = ADSENSE_CLIENT !== "";

export type AdSlotKey = "toolBelow" | "contentMiddle" | "beforeFooter";

export interface AdSlotDefinition {
  /** Ad unit id from the AdSense dashboard. */
  slotId: string;
  /** Accessible label for the region, not shown as marketing copy. */
  label: string;
}

/** AdSense slot ids are plain numbers; anything else is ignored. */
export function normalizeSlotId(value: string | undefined): string {
  const trimmed = value?.trim() ?? "";
  return /^\d+$/.test(trimmed) ? trimmed : "";
}

const SLOT_IDS: Record<AdSlotKey, string> = {
  toolBelow: normalizeSlotId(process.env.NEXT_PUBLIC_AD_SLOT_TOOL_BELOW),
  contentMiddle: normalizeSlotId(process.env.NEXT_PUBLIC_AD_SLOT_CONTENT_MIDDLE),
  beforeFooter: normalizeSlotId(process.env.NEXT_PUBLIC_AD_SLOT_BEFORE_FOOTER),
};

export const AD_SLOTS: Record<AdSlotKey, AdSlotDefinition> = {
  toolBelow: { slotId: SLOT_IDS.toolBelow, label: "Advertisement" },
  contentMiddle: { slotId: SLOT_IDS.contentMiddle, label: "Advertisement" },
  beforeFooter: { slotId: SLOT_IDS.beforeFooter, label: "Advertisement" },
};

/** True once at least one valid ad unit id has been configured. */
export const ADS_ENABLED = (Object.keys(AD_SLOTS) as AdSlotKey[]).some(
  (key) => AD_SLOTS[key].slotId !== "",
);

/** True only when ads can actually be requested: a client and at least one unit. */
export const ADSERVING_ENABLED = ADSENSE_SCRIPT_ENABLED && ADS_ENABLED;

export function isSlotActive(key: AdSlotKey): boolean {
  if (!ADSERVING_ENABLED) return false;
  return Boolean(AD_SLOTS[key]?.slotId);
}

/** Body of /ads.txt. Google's certification authority id is fixed. */
export function adsTxtBody(): string | null {
  if (!ADSENSE_PUBLISHER_ID) return null;
  return `google.com, ${ADSENSE_PUBLISHER_ID}, DIRECT, f08c47fec0942fa0\n`;
}
