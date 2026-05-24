export function TableSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div aria-hidden="true">
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          class="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-4 py-4 border-b border-slate-100 animate-pulse"
        >
          <div>
            <div class="h-3.5 w-48 rounded bg-slate-200" />
            <div class="mt-2 h-3 w-32 rounded bg-slate-100" />
          </div>
          <div class="h-3.5 w-24 rounded bg-slate-200 justify-self-center" />
          <div class="h-3.5 w-16 rounded bg-slate-200 justify-self-center" />
          <div class="h-3.5 w-12 rounded bg-slate-200 justify-self-end" />
        </div>
      ))}
    </div>
  );
}
