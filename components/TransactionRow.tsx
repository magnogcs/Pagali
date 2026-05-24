import type { Transaction } from "../lib/types.ts";
import { methodLabel } from "../lib/labels.ts";
import { timeHHmm, timeHHmmShort } from "../lib/format.ts";
import { StatusText } from "./StatusText.tsx";
import CopyExternalId from "../islands/CopyExternalId.tsx";

export function TransactionRow({ transaction }: { transaction: Transaction }) {
  const createdAt = new Date(transaction.createdAt);
  const method = methodLabel(transaction.method, transaction.installments);

  return (
    <div class="mx-4 md:mx-6 lg:mx-10 px-3 py-4 border-b border-slate-100">
      <div class="md:hidden">
        <div class="flex items-start justify-between gap-3">
          <div class="flex-1 min-w-0">
            <StatusText transaction={transaction} />
          </div>
          <span class="text-sm text-muted whitespace-nowrap">
            {timeHHmmShort(createdAt)}
          </span>
        </div>
        <div class="mt-2 flex items-center gap-2 text-sm">
          <span class="text-slate-700 font-medium">{method}</span>
          {transaction.externalId && (
            <>
              <span class="text-slate-300">|</span>
              <span class="text-muted inline-flex items-center gap-1">
                ID externo: <CopyExternalId value={transaction.externalId} />
              </span>
            </>
          )}
        </div>
      </div>

      <div class="hidden md:grid lg:hidden grid-cols-[2fr_1fr_1fr] gap-4 items-start">
        <div>
          <StatusText transaction={transaction} />
          {transaction.externalId && (
            <p class="text-sm text-muted mt-1 inline-flex items-center gap-1">
              ID externo: <CopyExternalId value={transaction.externalId} />
            </p>
          )}
        </div>
        <div class="text-sm text-slate-700 font-semibold text-center">
          {method}
        </div>
        <div class="text-sm text-muted text-right">
          {timeHHmmShort(createdAt)}
        </div>
      </div>

      <div class="hidden lg:grid lg:grid-cols-[2fr_1fr_1fr_1fr] gap-4 items-center">
        <StatusText transaction={transaction} />
        <div class="text-sm text-slate-700 text-center font-semibold">
          {method}
        </div>
        <div class="text-sm text-center">
          {transaction.externalId
            ? <CopyExternalId value={transaction.externalId} />
            : <span class="text-slate-300">—</span>}
        </div>
        <div class="text-sm text-muted text-right">
          {timeHHmm(createdAt)}
        </div>
      </div>
    </div>
  );
}
