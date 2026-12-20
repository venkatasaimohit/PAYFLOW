export type PaymentStatus =
  | "idle"
  | "processing"
  | "success"
  | "failed"
  | "timeout";
export type CardType =
  | "visa"
  | "mastercard"
  | "amex"
  | "rupay"
  | "discover"
  | "diners"
  | "jcb"
  | "unionpay"
  | "unknown";
export type Currency = "INR" | "USD";
export interface PaymentPayload {
  transactionId: string;
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  amount: number;
  currency: Currency;
  attempt: number;
}
export interface Transaction {
  id: string;
  amount: number;
  currency: Currency;
  status: PaymentStatus;
  timestamp: string;
  cardholderName: string;
  maskedCardNumber: string;
  cardType: CardType;
  attemptCount: number;
  failureReason?: string;
}
export interface GatewayResponse {
  status: "success" | "failed";
  transactionId: string;
  message: string;
}
export interface PaymentState {
  status: PaymentStatus;
  currentTransactionId: string | null;
  currentAttempt: number;
  maxAttempts: number;
  transactions: Transaction[];
  selectedTransaction: Transaction | null;
}
