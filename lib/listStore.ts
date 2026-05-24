import { signal } from "@preact/signals";
import type { Transaction, TransactionListQuery } from "./types.ts";
import { serializeQuery } from "./query.ts";

export const items = signal<Transaction[]>([]);
export const hasMore = signal(false);
export const loading = signal(false);
export const error = signal<string | null>(null);
export const page = signal(1);
export const pageSize = signal(10);
export const query = signal<TransactionListQuery>({ page: 1, pageSize: 10 });

let initialized = false;

export function hydrate(initial: {
  items: Transaction[];
  hasMore: boolean;
  page: number;
  pageSize: number;
  query: TransactionListQuery;
}) {
  if (initialized) return;
  items.value = initial.items;
  hasMore.value = initial.hasMore;
  page.value = initial.page;
  pageSize.value = initial.pageSize;
  query.value = initial.query;
  initialized = true;
}

function buildUrl(q: TransactionListQuery): string {
  const params = serializeQuery({ ...q, page: 1 });
  const search = params.toString();
  return search ? `/?${search}` : "/";
}

interface ListResponse {
  items: Transaction[];
  hasMore: boolean;
  page: number;
  pageSize: number;
}

export async function applyQuery(next: Partial<TransactionListQuery>) {
  if (loading.value) return;
  const merged: TransactionListQuery = {
    ...query.value,
    ...next,
    page: 1,
    pageSize: pageSize.value,
  };
  query.value = merged;
  globalThis.history.pushState(null, "", buildUrl(merged));

  loading.value = true;
  error.value = null;
  const params = serializeQuery(merged);
  try {
    const res = await fetch(`/api/transactions?${params.toString()}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json() as ListResponse;
    items.value = data.items;
    hasMore.value = data.hasMore;
    page.value = data.page;
  } catch (err) {
    error.value = err instanceof Error
      ? err.message
      : "Erro ao aplicar filtros.";
  } finally {
    loading.value = false;
  }
}

export async function loadMore() {
  if (loading.value || !hasMore.value) return;
  const nextPage = page.value + 1;
  const params = serializeQuery({ ...query.value, page: nextPage });
  params.set("pageSize", String(pageSize.value));
  params.set("page", String(nextPage));

  loading.value = true;
  error.value = null;
  try {
    const res = await fetch(`/api/transactions?${params.toString()}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json() as ListResponse;
    items.value = [...items.value, ...data.items];
    hasMore.value = data.hasMore;
    page.value = data.page;
  } catch (err) {
    error.value = err instanceof Error
      ? err.message
      : "Erro ao carregar mais resultados.";
  } finally {
    loading.value = false;
  }
}
