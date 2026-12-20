import type { CardType } from "../types/payment";
import { detectCardType, getCardCvvLength } from "./cardDetector";
export function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, "");
  const type = detectCardType(digits);
  const max = type === "amex" ? 15 : type === "visa" ? 19 : 16;
  const d = digits.slice(0, max);
  if (type === "amex")
    return [d.slice(0, 4), d.slice(4, 10), d.slice(10, 15)]
      .filter(Boolean)
      .join(" ");
  return d.replace(/(.{4})/g, "$1 ").trim();
}
export function maskCardNumber(value: string): string {
  const d = value.replace(/\D/g, "");
  return d ? `•••• •••• •••• ${d.slice(-4)}` : "";
}
export function getCardMaxLength(type: CardType): number {
  return type === "amex" ? 15 : type === "visa" ? 19 : 16;
}
export { getCardCvvLength };
