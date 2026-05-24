import type {
  PaymentMethod,
  TransactionListQuery,
  TransactionStatus,
} from "./types.ts";
import { STATUS_ORDER } from "./labels.ts";

export const DEFAULT_PAGE_SIZE = 10;

const VALID_METHODS: PaymentMethod[] = ["credit_card", "pix", "boleto"];

export function parseQuery(
  searchParams: URLSearchParams,
): TransactionListQuery {
  const statusRaw = searchParams.getAll("status").flatMap((v) => v.split(","));
  const status = statusRaw.filter((v): v is TransactionStatus =>
    STATUS_ORDER.includes(v as TransactionStatus)
  );
  const methodRaw = searchParams.getAll("method").flatMap((v) => v.split(","));
  const method = methodRaw.filter((v): v is PaymentMethod =>
    VALID_METHODS.includes(v as PaymentMethod)
  );
  const search = searchParams.get("search")?.trim() || undefined;
  const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
  const pageSize = Math.min(
    100,
    Math.max(
      1,
      Number(searchParams.get("pageSize") ?? DEFAULT_PAGE_SIZE) ||
        DEFAULT_PAGE_SIZE,
    ),
  );
  return {
    status: status.length > 0 ? status : undefined,
    method: method.length > 0 ? method : undefined,
    search,
    page,
    pageSize,
  };
}

export function serializeQuery(
  query: Partial<TransactionListQuery>,
): URLSearchParams {
  const params = new URLSearchParams();
  if (query.status && query.status.length > 0) {
    params.set("status", query.status.join(","));
  }
  if (query.method && query.method.length > 0) {
    params.set("method", query.method.join(","));
  }
  if (query.search) params.set("search", query.search);
  if (query.page && query.page > 1) params.set("page", String(query.page));
  return params;
}
