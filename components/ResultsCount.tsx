export function ResultsCount({ count }: { count: number }) {
  return (
    <p class="text-sm text-muted">
      Exibindo {count} {count === 1 ? "resultado" : "resultados"}
    </p>
  );
}
