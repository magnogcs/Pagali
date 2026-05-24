import type { Transaction } from "../lib/types.ts";
import { currencyBRL } from "../lib/format.ts";
import { STATUS_LABELS } from "../lib/labels.ts";

export function StatusText({ transaction }: { transaction: Transaction }) {
  return (
    <div>
      <p class="text-base font-semibold text-ink">
        {currencyBRL(transaction.amount)}{" "}
        <span class="">
          {STATUS_LABELS[transaction.status]}
        </span>
      </p>
      {transaction.customerName && (
        <p class="text-sm font-normal text-muted mt-0.5">
          de {transaction.customerName}
        </p>
      )}
    </div>
  );
}
