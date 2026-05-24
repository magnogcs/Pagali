import type { PaymentMethod, TransactionStatus } from "./types.ts";

export const STATUS_LABELS: Record<TransactionStatus, string> = {
  created: "criado",
  pre_authorized: "pré-autorizado",
  waiting_payment: "aguardando pagamento",
  under_review: "em análise de risco",
  authorized: "autorizado",
  paid: "pago",
  refunded: "devolução",
  chargedback: "chargeback",
  expired: "expirado",
  failed: "falho",
  canceled: "cancelado",
};

export const STATUS_FILTER_LABELS: Record<TransactionStatus, string> = {
  created: "Criados",
  pre_authorized: "Pré-autorizado",
  waiting_payment: "Aguardando pagamento",
  under_review: "Em análise de risco",
  authorized: "Autorizado",
  paid: "Pago",
  refunded: "Devolução",
  chargedback: "Chargeback",
  expired: "Expirado",
  failed: "Falho",
  canceled: "Cancelado",
};

export const STATUS_ORDER: TransactionStatus[] = [
  "created",
  "pre_authorized",
  "waiting_payment",
  "under_review",
  "authorized",
  "paid",
  "refunded",
  "chargedback",
  "expired",
  "failed",
  "canceled",
];

export const METHOD_LABELS: Record<PaymentMethod, string> = {
  credit_card: "C. de crédito",
  pix: "Pix",
  boleto: "Boleto",
  unknown: "—",
};

export const METHOD_FILTER_OPTIONS: { value: PaymentMethod; label: string }[] =
  [
    { value: "credit_card", label: "Cartão de crédito" },
    { value: "pix", label: "Pix" },
    { value: "boleto", label: "Boleto" },
  ];

export const METHOD_FILTER_ORDER: PaymentMethod[] = METHOD_FILTER_OPTIONS.map(
  (o) => o.value,
);

export function methodLabel(method: PaymentMethod, installments: number) {
  if (method === "credit_card" && installments > 0) {
    return `C. de crédito (${installments}x)`;
  }
  return METHOD_LABELS[method];
}
