import type { Transaction } from "../lib/types.ts";
import { groupByDay } from "../lib/format.ts";
import { TransactionRow } from "./TransactionRow.tsx";

export function TransactionTableHeader() {
  return (
    <div class="hidden font-semibold lg:grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-3 pb-2 border-b border-slate-200 text-xs uppercase tracking-wider text-muted">
      <div>Status Pagamento</div>
      <div class="text-center">Método de pag.</div>
      <div class="text-center">ID Externo</div>
      <div class="text-right">Criação</div>
    </div>
  );
}

export function TransactionTable(
  { items, now }: { items: Transaction[]; now: Date },
) {
  const groups = groupByDay(items, now);
  return (
    <div>
      {groups.map((group) => (
        <section key={group.key}>
          <h2 class="px-4 md:px-6 lg:px-10 pt-3 pb-2 text-sm text-slate-600">
            {group.label}
          </h2>
          <div>
            {group.items.map((tx) => (
              <TransactionRow key={tx.id} transaction={tx} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
