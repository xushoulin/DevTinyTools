/**
 * Named samples for shareable tool URLs.
 */
import {
  CSV_EXAMPLE,
  FORMATTER_EXAMPLE,
  VALIDATOR_INVALID_EXAMPLE,
  VALIDATOR_VALID_EXAMPLE,
} from "./examples";

export const SAMPLES = {
  default: "default",
  bigint: "bigint",
  trailingComma: "trailing-comma",
  orders: "orders",
  apiResponse: "api-response",
} as const;

export type SampleName = (typeof SAMPLES)[keyof typeof SAMPLES];

const JSON_SAMPLES: Record<string, string> = {
  [SAMPLES.default]: FORMATTER_EXAMPLE,
  [SAMPLES.apiResponse]: `{"id":9007199254740993,"user":{"name":"Ada","email":"ada@example.com"},"tags":["beta","internal"],"active":true}`,
  [SAMPLES.bigint]: `{"orderId":9007199254740993,"paymentId":9007199254740995,"note":"IDs above 2^53 lose precision after JSON.parse"}`,
  [SAMPLES.trailingComma]: `{"service":"checkout","retries":3,}`,
  [SAMPLES.orders]: `{"orders":[{"id":"ORD-1001","total":129.5,"currency":"USD"},{"id":"ORD-1002","total":42,"currency":"USD"}]}`,
};

const CSV_SAMPLES: Record<string, string> = {
  [SAMPLES.default]: CSV_EXAMPLE,
  [SAMPLES.orders]: `id,user.name,user.role\n1,"A, B",admin\n2,C,viewer`,
};

const VALIDATOR_SAMPLES: Record<string, string> = {
  [SAMPLES.default]: VALIDATOR_VALID_EXAMPLE,
  [SAMPLES.trailingComma]: VALIDATOR_INVALID_EXAMPLE,
};

/** Returns a sample by name, or null when the name is unknown. */
export function getSample(kind: "json" | "csv" | "validator", name: string | null): string | null {
  if (!name) return null;
  const table = kind === "json" ? JSON_SAMPLES : kind === "csv" ? CSV_SAMPLES : VALIDATOR_SAMPLES;
  return table[name] ?? null;
}
