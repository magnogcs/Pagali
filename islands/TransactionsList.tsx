import type { Transaction, TransactionListQuery } from "../lib/types.ts";
import { TransactionTable } from "../components/TransactionTable.tsx";
import { TableSkeleton } from "../components/TableSkeleton.tsx";
import { ResultsCount } from "../components/ResultsCount.tsx";
import { EmptyState } from "../components/EmptyState.tsx";
import {
  error,
  hasMore,
  hydrate,
  items,
  loadMore,
  loading,
} from "../lib/listStore.ts";

interface Props {
  initialItems: Transaction[];
  initialHasMore: boolean;
  page: number;
  pageSize: number;
  query: TransactionListQuery;
  now: string;
}

export default function TransactionsList(props: Props) {
  hydrate({
    items: props.initialItems,
    hasMore: props.initialHasMore,
    page: props.page,
    pageSize: props.pageSize,
    query: props.query,
  });
  const now = new Date(props.now);

  if (items.value.length === 0 && !loading.value) {
    return <EmptyState />;
  }

  return (
    <div>
      <TransactionTable items={items.value} now={now} />
      {loading.value && <TableSkeleton rows={3} />}
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3 px-4 md:px-6 lg:px-10 py-6">
        <ResultsCount count={items.value.length} />
        <div class="flex-1 flex justify-center">
          {hasMore.value && (
            <button
              type="button"
              onClick={loadMore}
              disabled={loading.value}
              class="font-semibold p-4 rounded-md border border-slate-300 bg-white text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              {loading.value ? "Carregando…" : "Carregar mais"}
            </button>
          )}
        </div>
        <div class="md:w-32" />
      </div>
      {error.value && (
        <p class="px-4 md:px-6 lg:px-10 pb-4 text-sm text-rose-700">{error.value}</p>
      )}
    </div>
  );
}
