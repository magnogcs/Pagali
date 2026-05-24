import { lastUpdatedLabel } from "../lib/format.ts";

export function PageHeader({ updatedAt }: { updatedAt: Date }) {
  return (
    <header class="mb-4 lg:mb-6">
      <h1 class="lg:hidden text-base font-semibold text-ink text-center">
        Pagamentos e saques
      </h1>
      <h1 class="hidden lg:block text-2xl font-semibold text-ink tracking-tight">
        Pagamentos
      </h1>
      <p class="hidden lg:block mt-1 text-[12px] text-muted">
        {lastUpdatedLabel(updatedAt)}
      </p>
    </header>
  );
}
