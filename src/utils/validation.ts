import { z } from "zod";
import { detectCardType, getCardCvvLength } from "./cardDetector";
export function validateLuhn(value: string): boolean {
  const d = value.replace(/\D/g, "");
  if (!/^\d+$/.test(d)) return false;
  let sum = 0,
    alt = false;
  for (let i = d.length - 1; i >= 0; i--) {
    let x = +d[i];
    if (alt) {
      x *= 2;
      if (x > 9) x -= 9;
    }
    sum += x;
    alt = !alt;
  }
  return sum % 10 === 0;
}
export function validateExpiry(v: string): boolean {
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(v)) return false;
  const [m, y] = v.split("/").map(Number);
  const now = new Date();
  const full = 2000 + y;
  return (
    full > now.getFullYear() ||
    (full === now.getFullYear() && m >= now.getMonth() + 1)
  );
}
export const paymentSchema = z
  .object({
    cardholderName: z
      .string()
      .trim()
      .min(2, "Enter the name printed on your card")
      .max(60, "Name is too long"),
    cardNumber: z
      .string()
      .transform((v) => v.replace(/\D/g, ""))
      .refine((v) => {
        const t = detectCardType(v);
        const lengths: Record<string, number[]> = {
          visa: [13, 16, 19],
          mastercard: [16],
          amex: [15],
          rupay: [16],
          discover: [16, 19],
          diners: [14],
          jcb: [16],
          unionpay: [16, 17, 18, 19],
        };
        return !!lengths[t]?.includes(v.length) && validateLuhn(v);
      }, "Enter a valid card number"),
    expiryDate: z
      .string()
      .refine(validateExpiry, "Enter a valid, unexpired date (MM/YY)"),
    cvv: z.string().regex(/^\d{3,4}$/, "Enter your card security code"),
    amount: z
      .number()
      .finite()
      .positive("Enter an amount greater than zero")
      .max(10000000, "Amount is too large"),
    currency: z.enum(["INR", "USD"]),
  })
  .superRefine((d, c) => {
    const expected = getCardCvvLength(detectCardType(d.cardNumber));
    if (d.cvv.length !== expected)
      c.addIssue({
        code: "custom",
        path: ["cvv"],
        message: `Security code must be ${expected} digits`,
      });
  });
export type PaymentFormValues = z.infer<typeof paymentSchema>;
