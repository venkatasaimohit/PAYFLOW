import { usePaymentStore } from "../../store/paymentStore";

export default function TransactionDetails() {
  const transaction = usePaymentStore(
    (state) => state.selectedTransaction
  );

  const selectTransaction = usePaymentStore(
    (state) => state.selectTransaction
  );

  if (!transaction) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
      onClick={() => selectTransaction(null)}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="transaction-title"
        className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 id="transaction-title" className="text-xl font-bold">
            Transaction details
          </h2>

          <button
            onClick={() => selectTransaction(null)}
            aria-label="Close transaction details"
            className="rounded-lg px-3 py-2 text-muted-foreground hover:bg-muted-surface"
          >
            ✕
          </button>
        </div>

        <div className="mt-6 space-y-4 text-sm">

          <Detail label="Transaction ID" value={transaction.id} />

          <Detail
            label="Amount"
            value={`${transaction.currency === "INR" ? "₹" : "$"}${transaction.amount.toFixed(2)}`}
          />

          <Detail label="Status" value={transaction.status} />

          <Detail label="Cardholder" value={transaction.cardholderName} />

          <Detail
            label="Card"
            value={`${transaction.cardType.toUpperCase()} ${transaction.maskedCardNumber}`}
          />

          <Detail
            label="Attempts"
            value={`${transaction.attemptCount} of 3`}
          />

          <Detail
            label="Timestamp"
            value={new Date(transaction.timestamp).toLocaleString()}
          />

          {transaction.failureReason && (
            <Detail
              label="Failure reason"
              value={transaction.failureReason}
            />
          )}

        </div>

      </section>
    </div>
  );
}

function Detail({
  label,
  value
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex justify-between gap-4 border-b border-border pb-3">
      <span className="text-muted-foreground">{label}</span>

      <span className="break-all text-right font-semibold">
        {value}
      </span>
    </div>
  );
}
