import type { CardType } from "../types/payment";
export function detectCardType(value: string): CardType {
  const n = value.replace(/\D/g, "");
  if (!n) return "unknown";
  if (/^4/.test(n)) return "visa";
  if (/^(5[1-5]|2(2[2-9]|[3-6]\d|7([01]|20)))/.test(n)) return "mastercard";
  if (/^3[47]/.test(n)) return "amex";
  if (/^(508|606|607|608|6521|6522)/.test(n)) return "rupay";
  if (/^(6011|65|64[4-9]|622)/.test(n)) return "discover";
  if (/^(30[0-5]|36|38|39)/.test(n)) return "diners";
  if (/^35(2[89]|[3-8]\d)/.test(n)) return "jcb";
  if (/^62/.test(n)) return "unionpay";
  return "unknown";
}
export function getCardCvvLength(type: CardType) {
  return type === "amex" ? 4 : 3;
}
