export function ErrorState({ message }: { message: string }) {
  return (
    <div class="mx-4 my-8 rounded-lg border border-rose-200 bg-rose-50 p-6 text-sm text-rose-900">
      <p class="font-medium">Não foi possível carregar os pagamentos.</p>
      <p class="mt-1 text-rose-800/80">{message}</p>
    </div>
  );
}
