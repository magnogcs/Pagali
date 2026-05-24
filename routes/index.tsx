import { Head } from "fresh/runtime";
import { page } from "fresh";
import { define } from "../utils.ts";
import { listTransactions, PagaliConfigError } from "../lib/pagali.ts";
import { parseQuery } from "../lib/query.ts";
import { PageHeader } from "../components/PageHeader.tsx";
import { TransactionTableHeader } from "../components/TransactionTable.tsx";
import { ErrorState } from "../components/ErrorState.tsx";
import Filters from "../islands/Filters.tsx";
import TransactionsList from "../islands/TransactionsList.tsx";
import type { Transaction, TransactionListQuery } from "../lib/types.ts";

interface PageData {
  initialItems: Transaction[];
  initialHasMore: boolean;
  page: number;
  pageSize: number;
  query: TransactionListQuery;
  error: string | null;
  now: string;
}

export const handler = define.handlers({
  async GET(ctx) {
    const url = new URL(ctx.req.url);
    const query = parseQuery(url.searchParams);
    const now = new Date().toISOString();
    try {
      const result = await listTransactions(query);
      const data: PageData = {
        initialItems: result.items,
        initialHasMore: result.hasMore,
        page: result.page,
        pageSize: result.pageSize,
        query,
        error: null,
        now,
      };
      return page(data);
    } catch (err) {
      const message = err instanceof PagaliConfigError
        ? err.message
        : err instanceof Error
        ? err.message
        : "Erro inesperado.";
      const data: PageData = {
        initialItems: [],
        initialHasMore: false,
        page: query.page,
        pageSize: query.pageSize,
        query,
        error: message,
        now,
      };
      return page(data);
    }
  },
});

export default define.page<typeof handler>(function Pagamentos({ data }) {
  return (
    <>
      <Head>
        <title>Pagamentos</title>
      </Head>
      <main class="min-h-screen bg-slate-50">
        <div class="max-w-7xl mx-auto md:px-6 lg:px-8 md:py-8">
          <div class="bg-white md:rounded-xl md:shadow-sm md:border md:border-slate-200">
            <div class="p-4 md:p-6 lg:p-10">
              <PageHeader updatedAt={new Date(data.now)} />
              <Filters query={data.query} />
            </div>
            {data.error ? <ErrorState message={data.error} /> : (
              <>
                <div class="px-4 md:px-6 lg:px-10">
                  <TransactionTableHeader />
                </div>
                <TransactionsList
                  initialItems={data.initialItems}
                  initialHasMore={data.initialHasMore}
                  page={data.page}
                  pageSize={data.pageSize}
                  query={data.query}
                  now={data.now}
                />
              </>
            )}
          </div>
        </div>
      </main>
    </>
  );
});
