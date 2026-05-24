import { useSignal } from "@preact/signals";

export default function CopyExternalId({ value }: { value: string }) {
  const copied = useSignal(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      copied.value = true;
      setTimeout(() => copied.value = false, 1500);
    } catch {
      copied.value = false;
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      class="font-semibold inline-flex items-center gap-1.5 text-sm text-brand hover:text-teal-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded"
      aria-label={`Copiar ID externo ${value}`}
    >
      <span>{value}</span>
      {copied.value
        ? (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )
        : (
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        )}
    </button>
  );
}
