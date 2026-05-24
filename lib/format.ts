import type { Transaction } from "./types.ts";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function currencyBRL(amountCents: number): string {
  return currencyFormatter.format(amountCents / 100);
}

const longDateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const weekdayFormatter = new Intl.DateTimeFormat("pt-BR", { weekday: "long" });

const timeFormatter = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function daysDiff(from: Date, to: Date): number {
  const ms = startOfDay(to).getTime() - startOfDay(from).getTime();
  return Math.round(ms / 86_400_000);
}

export function dateGroupLabel(date: Date, now = new Date()): string {
  const base = longDateFormatter.format(date);
  const diff = daysDiff(date, now);
  if (diff === 0) return `${base}, hoje`;
  if (diff === 1) return `${base}, ontem`;
  const weekday = weekdayFormatter.format(date);
  return `${base}, ${weekday}`;
}

export function timeHHmm(date: Date): string {
  return `às ${timeFormatter.format(date)}`;
}

export function timeHHmmShort(date: Date): string {
  return timeFormatter.format(date);
}

export function dayKey(date: Date): string {
  return startOfDay(date).toISOString();
}

export interface DayGroup {
  key: string;
  label: string;
  items: Transaction[];
}

export function groupByDay(items: Transaction[], now = new Date()): DayGroup[] {
  const map = new Map<string, DayGroup>();
  for (const item of items) {
    const date = new Date(item.createdAt);
    const key = dayKey(date);
    let group = map.get(key);
    if (!group) {
      group = { key, label: dateGroupLabel(date, now), items: [] };
      map.set(key, group);
    }
    group.items.push(item);
  }
  return [...map.values()];
}

export function lastUpdatedLabel(date = new Date()): string {
  return `Atualizado hoje às ${timeFormatter.format(date)}`;
}
