import { usePaymentStore } from "../store/paymentStore";
import { Eye } from "lucide-react";
import type { Transaction } from "../types/payment";
import TransactionDetails from "../components/transactions/TransactionDetails";

export default function Transactions() {
  const transactions = usePaymentStore(
    (state) => state.transactions
  );

  const selectTransaction = usePaymentStore(
    (state) => state.selectTransaction
  );

  const statusColors = {
    success: "bg-success/10 text-success",
    failed: "bg-danger/10 text-danger",
    timeout: "bg-warning/10 text-warning",
    processing: "bg-info/10 text-info",
    idle: "bg-muted-surface text-muted-foreground"
  };

  return (
    <div className="mx-auto max-w-5xl">

      <h1 className="text-3xl font-bold text-foreground">
        Transaction history
      </h1>

      <p className="mt-2 text-muted-foreground">
        View all your simulated payment transactions.
      </p>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-card">

        <table className="w-full min-w-[650px] text-left text-sm">

          <thead className="bg-muted-surface text-muted-foreground">
            <tr>
              <th className="p-4">Transaction ID</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Status</th>
              <th className="p-4">Timestamp</th>
              <th className="p-4">Details</th>
            </tr>
          </thead>

          <tbody>

            {transactions.map((transaction) => (
              <TransactionRow
                key={transaction.id}
                transaction={transaction}
                statusColors={statusColors}
                onSelect={() => selectTransaction(transaction)}
              />
            ))}

            {transactions.length === 0 && (
              <tr>
                <td colSpan={5} className="p-10 text-center text-muted-foreground">
                  No transactions yet. Start your first payment.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>
      <TransactionDetails />
    </div>
  );
}

function TransactionRow({
  transaction,
  statusColors,
  onSelect
}: {
  transaction: Transaction;
  statusColors: Record<string, string>;
  onSelect: () => void;
}) {
  const symbol = transaction.currency === "INR" ? "₹" : "$";

  return (
    <tr className="border-t border-border hover:bg-muted-surface">

      <td className="p-4 font-mono text-xs text-foreground">
        {transaction.id}
      </td>

      <td className="p-4 font-semibold text-foreground">
        {symbol}{transaction.amount.toFixed(2)}
      </td>

      <td className="p-4">
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColors[transaction.status]}`}>
          {transaction.status}
        </span>
      </td>

      <td className="p-4 text-muted-foreground">
        {new Date(transaction.timestamp).toLocaleString()}
      </td>

      <td className="p-4">
        <button
          type="button"
          onClick={onSelect}
          aria-label="View transaction details"
          className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-border/80 bg-card/70 px-3.5 py-2 text-sm font-semibold text-brand-foreground shadow-sm backdrop-blur-md transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-brand-foreground/35 hover:bg-gradient-to-r hover:from-brand-foreground/10 hover:to-info/5 hover:shadow-md hover:brightness-105 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-foreground/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Eye size={16} aria-hidden="true" />
          View
        </button>
      </td>

    </tr>
  );
}
