import { useSignal } from "@preact/signals";
import { useEffect, useRef } from "preact/hooks";
import type {
  PaymentMethod,
  TransactionListQuery,
  TransactionStatus,
} from "../lib/types.ts";
import {
  METHOD_FILTER_OPTIONS,
  METHOD_FILTER_ORDER,
  STATUS_FILTER_LABELS,
  STATUS_ORDER,
} from "../lib/labels.ts";
import { applyQuery } from "../lib/listStore.ts";

interface FiltersProps {
  query: TransactionListQuery;
}

function PlusIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="16" />
      <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function Chip(
  { active, label, onClick, expanded }: {
    active: boolean;
    label: string;
    onClick: () => void;
    expanded: boolean;
  },
) {
  const filled = active || expanded;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={expanded}
      aria-haspopup="listbox"
      class={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-sm text-slate-700 transition-colors cursor-pointer ${
        filled
          ? "border-solid border-slate-300 bg-[#F7F8F9]"
          : "border-dashed border-slate-300 hover:border-slate-400"
      }`}
    >
      <PlusIcon />
      <span>{label}</span>
    </button>
  );
}

function StatusPopover(
  { initial, onChange }: {
    initial: TransactionStatus[];
    onChange: (next: TransactionStatus[]) => void;
  },
) {
  const open = useSignal(false);
  const selected = useSignal<TransactionStatus[]>(initial);
  const ref = useRef<HTMLDivElement>(null);
  const allSelected = selected.value.length === 0 ||
    selected.value.length === STATUS_ORDER.length;

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) open.value = false;
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") open.value = false;
    }
    if (open.value) {
      document.addEventListener("mousedown", onDocClick);
      document.addEventListener("keydown", onKey);
    }
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open.value]);

  function toggle(value: TransactionStatus) {
    const set = new Set(selected.value);
    if (set.has(value)) set.delete(value);
    else set.add(value);
    const next = STATUS_ORDER.filter((s) => set.has(s));
    selected.value = next;
    onChange(next.length === STATUS_ORDER.length ? [] : next);
  }

  function clearAll() {
    selected.value = [];
    onChange([]);
  }

  return (
    <div class="relative" ref={ref}>
      <Chip
        active={initial.length > 0}
        label="Status"
        expanded={open.value}
        onClick={() => open.value = !open.value}
      />
      {open.value && (
        <div
          role="listbox"
          aria-label="Filtrar por status"
          class="absolute z-20 mt-2 w-64 rounded-lg border border-slate-200 bg-white shadow-lg p-2"
        >
          <label
            class={`flex items-center gap-2 px-2 py-1.5 rounded ${
              allSelected
                ? "opacity-50 cursor-not-allowed"
                : "cursor-pointer hover:bg-slate-50"
            }`}
          >
            <input
              type="checkbox"
              checked={allSelected}
              disabled={allSelected}
              onChange={clearAll}
              class={`accent-teal-600 ${
                allSelected ? "cursor-not-allowed" : "cursor-pointer"
              }`}
            />
            <span class="text-sm text-slate-700">Todos</span>
          </label>
          <div class="my-1 h-px bg-slate-100" />
          <div class="max-h-72 overflow-y-auto">
            {STATUS_ORDER.map((status) => (
              <label
                key={status}
                class="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-slate-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selected.value.includes(status)}
                  onChange={() => toggle(status)}
                  class="accent-teal-600"
                />
                <span class="text-sm text-slate-700">
                  {STATUS_FILTER_LABELS[status]}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MethodPopover(
  { initial, onChange }: {
    initial: PaymentMethod[];
    onChange: (next: PaymentMethod[]) => void;
  },
) {
  const open = useSignal(false);
  const selected = useSignal<PaymentMethod[]>(initial);
  const ref = useRef<HTMLDivElement>(null);
  const allSelected = selected.value.length === 0 ||
    selected.value.length === METHOD_FILTER_ORDER.length;

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) open.value = false;
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") open.value = false;
    }
    if (open.value) {
      document.addEventListener("mousedown", onDocClick);
      document.addEventListener("keydown", onKey);
    }
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open.value]);

  function toggle(value: PaymentMethod) {
    const set = new Set(selected.value);
    if (set.has(value)) set.delete(value);
    else set.add(value);
    const next = METHOD_FILTER_ORDER.filter((m: any) => set.has(m));
    selected.value = next;
    onChange(next.length === METHOD_FILTER_ORDER.length ? [] : next);
  }

  function clearAll() {
    selected.value = [];
    onChange([]);
  }

  return (
    <div class="relative" ref={ref}>
      <Chip
        active={initial.length > 0}
        label="Método"
        expanded={open.value}
        onClick={() => open.value = !open.value}
      />
      {open.value && (
        <div
          role="listbox"
          aria-label="Filtrar por método"
          class="absolute z-20 mt-2 w-56 rounded-lg border border-slate-200 bg-white shadow-lg p-2"
        >
          <label
            class={`flex items-center gap-2 px-2 py-1.5 rounded ${
              allSelected
                ? "opacity-50 cursor-not-allowed"
                : "cursor-pointer hover:bg-slate-50"
            }`}
          >
            <input
              type="checkbox"
              checked={allSelected}
              disabled={allSelected}
              onChange={clearAll}
              class={`accent-teal-600 ${
                allSelected ? "cursor-not-allowed" : "cursor-pointer"
              }`}
            />
            <span class="text-sm text-slate-700">Todos</span>
          </label>
          <div class="my-1 h-px bg-slate-100" />
          <div class="max-h-72 overflow-y-auto">
            {METHOD_FILTER_OPTIONS.map((opt) => (
              <label
                key={opt.value}
                class="flex items-center gap-2 px-2 py-1.5 rounded hover:bg-slate-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selected.value.includes(opt.value)}
                  onChange={() => toggle(opt.value)}
                  class="accent-teal-600"
                />
                <span class="text-sm text-slate-700">{opt.label}</span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SearchInput(
  { initial, onChange }: {
    initial: string;
    onChange: (next: string) => void;
  },
) {
  const value = useSignal(initial);
  const timer = useRef<number | undefined>(undefined);

  function schedule(next: string) {
    value.value = next;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => onChange(next.trim()), 350);
  }

  function submit(e: Event) {
    e.preventDefault();
    if (timer.current) clearTimeout(timer.current);
    onChange(value.value.trim());
  }

  return (
    <form onSubmit={submit} class="relative w-full lg:w-72">
      <input
        type="search"
        value={value.value}
        onInput={(e) => schedule((e.currentTarget as HTMLInputElement).value)}
        placeholder="Buscar transações"
        aria-label="Buscar transações"
        class="w-full rounded-lg border border-slate-300 bg-white pl-3 pr-4 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
      />
      <span class="absolute inset-y-0 right-2 flex items-center text-black">
        <SearchIcon />
      </span>
    </form>
  );
}

export default function Filters({ query }: FiltersProps) {
  function updateStatus(status: TransactionStatus[]) {
    applyQuery({ status: status.length ? status : undefined });
  }
  function updateMethod(method: PaymentMethod[]) {
    applyQuery({ method: method.length ? method : undefined });
  }
  function updateSearch(search: string) {
    applyQuery({ search: search || undefined });
  }

  return (
    <div class="flex flex-col-reverse lg:flex-row lg:items-center lg:justify-between gap-3 mb-4">
      <div class="flex flex-wrap items-center gap-2">
        <StatusPopover
          initial={query.status ?? []}
          onChange={updateStatus}
        />
        <MethodPopover initial={query.method ?? []} onChange={updateMethod} />
      </div>
      <SearchInput initial={query.search ?? ""} onChange={updateSearch} />
    </div>
  );
}
