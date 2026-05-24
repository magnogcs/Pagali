import type {
  PaymentMethod,
  Transaction,
  TransactionListQuery,
  TransactionListResult,
  TransactionStatus,
} from "./types.ts";

const DEFAULT_BASE_URL = "https://api.pagali.com.br";

export class PagaliConfigError extends Error {}
export class PagaliRequestError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

function readCredentials() {
  const apiKey = Deno.env.get("PAGALI_API_KEY");
  const apiSecret = Deno.env.get("PAGALI_API_SECRET");
  const baseUrl = Deno.env.get("PAGALI_API_BASE_URL") ?? DEFAULT_BASE_URL;
  if (!apiKey || !apiSecret) {
    throw new PagaliConfigError(
      "PAGALI_API_KEY e PAGALI_API_SECRET precisam estar definidos no .env",
    );
  }
  return { apiKey, apiSecret, baseUrl };
}

function authHeader(apiKey: string, apiSecret: string): string {
  return `Bearer ${apiKey}.${apiSecret}`;
}

function buildSearchParams(query: TransactionListQuery): URLSearchParams {
  const params = new URLSearchParams();
  params.set("page", String(query.page));
  params.set("pageSize", String(query.pageSize));
  if (query.status && query.status.length > 0) {
    params.set("status", query.status.join(","));
  }
  if (query.method && query.method.length > 0) {
    params.set("method", query.method.join(","));
  }
  if (query.search) {
    params.set("search", query.search);
  }
  return params;
}

interface RawTransaction {
  id?: string;
  amount?: number;
  status?: string;
  method?: string;
  methodSettings?: {
    installments?: number;
    cardholderName?: string | null;
  } | null;
  externalId?: string | null;
  customer?: {
    personName?: string | null;
    companyName?: string | null;
  } | null;
  createdAt?: string;
}

interface PaginatedEnvelope {
  data?: RawTransaction[];
  items?: RawTransaction[];
  results?: RawTransaction[];
  total?: number;
  totalCount?: number;
  count?: number;
  page?: number;
  pageSize?: number;
}

const KNOWN_STATUSES: TransactionStatus[] = [
  "created",
  "pre_authorized",
  "waiting_payment",
  "under_review",
  "authorized",
  "paid",
  "refunded",
  "chargedback",
  "expired",
  "failed",
  "canceled",
];

function normalizeStatus(value: string | undefined): TransactionStatus {
  return KNOWN_STATUSES.includes(value as TransactionStatus)
    ? value as TransactionStatus
    : "created";
}

function normalizeMethod(value: string | undefined): PaymentMethod {
  if (value === "credit_card" || value === "pix" || value === "boleto") {
    return value;
  }
  return "unknown";
}

function customerNameFor(raw: RawTransaction): string | null {
  const customer = raw.customer;
  if (!customer) return null;
  if (customer.personName) return customer.personName;
  if (customer.companyName) return customer.companyName;
  if (raw.method === "credit_card" && raw.methodSettings?.cardholderName) {
    return raw.methodSettings.cardholderName;
  }
  return null;
}

function normalizeTransaction(raw: RawTransaction): Transaction {
  return {
    id: raw.id ?? crypto.randomUUID(),
    amount: raw.amount ?? 0,
    status: normalizeStatus(raw.status),
    method: normalizeMethod(raw.method),
    installments: raw.methodSettings?.installments ?? 1,
    externalId: raw.externalId ?? null,
    customerName: customerNameFor(raw),
    createdAt: raw.createdAt ?? new Date().toISOString(),
  };
}

function extractRawList(payload: unknown): RawTransaction[] {
  if (Array.isArray(payload)) return payload as RawTransaction[];
  const envelope = payload as PaginatedEnvelope;
  return envelope.data ?? envelope.items ?? envelope.results ?? [];
}

function readTotal(
  headers: Headers,
  payload: unknown,
  fallback: number,
): number {
  const headerTotal = headers.get("x-total-count") ??
    headers.get("x-total") ??
    headers.get("x-pagination-total");
  if (headerTotal && !Number.isNaN(Number(headerTotal))) {
    return Number(headerTotal);
  }
  if (!Array.isArray(payload)) {
    const envelope = payload as PaginatedEnvelope;
    const candidate = envelope.total ?? envelope.totalCount ?? envelope.count;
    if (typeof candidate === "number") return candidate;
  }
  return fallback;
}

export async function listTransactions(
  query: TransactionListQuery,
  fetchImpl: typeof fetch = fetch,
): Promise<TransactionListResult> {
  const { apiKey, apiSecret, baseUrl } = readCredentials();
  const params = buildSearchParams(query);
  const url = `${baseUrl}/v1/transactions?${params.toString()}`;

  const res = await fetchImpl(url, {
    headers: {
      Authorization: authHeader(apiKey, apiSecret),
      Accept: "application/json",
    },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new PagaliRequestError(
      `Pagali respondeu ${res.status}: ${body.slice(0, 200)}`,
      res.status,
    );
  }
  const payload = await res.json();
  const rawItems = extractRawList(payload);
  const items = rawItems.map(normalizeTransaction);
  const knownTotal = readTotal(res.headers, payload, -1);
  const hasMore = knownTotal >= 0
    ? items.length + (query.page - 1) * query.pageSize < knownTotal
    : items.length === query.pageSize;
  const total = knownTotal >= 0
    ? knownTotal
    : items.length + (query.page - 1) * query.pageSize + (hasMore ? 1 : 0);
  return {
    items,
    total,
    hasMore,
    page: query.page,
    pageSize: query.pageSize,
  };
}
