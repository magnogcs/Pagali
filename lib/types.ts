export type TransactionStatus =
  | "created"
  | "pre_authorized"
  | "waiting_payment"
  | "under_review"
  | "authorized"
  | "paid"
  | "refunded"
  | "chargedback"
  | "expired"
  | "failed"
  | "canceled";

export type PaymentMethod = "credit_card" | "pix" | "boleto" | "unknown";

export interface Transaction {
  id: string;
  amount: number;
  status: TransactionStatus;
  method: PaymentMethod;
  installments: number;
  externalId: string | null;
  customerName: string | null;
  createdAt: string;
}

export interface TransactionListQuery {
  status?: TransactionStatus[];
  method?: PaymentMethod[];
  search?: string;
  page: number;
  pageSize: number;
}

export interface TransactionListResult {
  items: Transaction[];
  total: number;
  hasMore: boolean;
  page: number;
  pageSize: number;
}
