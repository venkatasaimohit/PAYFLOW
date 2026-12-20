import PaymentForm from "../components/payment/PaymentForm";
export default function Checkout() {
  return (
    <div className="mx-auto max-w-6xl page-enter">
      <div className="mb-7">
        <p className="eyebrow">PAYFLOW / CHECKOUT</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          A simpler way to pay.
        </h1>
        <p className="mt-2 max-w-xl text-sm text-[var(--muted)] sm:text-base">
          Review your card and enter your payment details to complete this
          simulated transaction.
        </p>
      </div>
      <PaymentForm />
    </div>
  );
}
