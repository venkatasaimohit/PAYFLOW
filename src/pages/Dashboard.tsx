import { Link } from "react-router-dom";
import { ArrowRight, CreditCard, History, ShieldCheck } from "lucide-react";
import { usePaymentStore } from "../store/paymentStore";

export default function Dashboard() {
  const transactions = usePaymentStore(
    (state) => state.transactions
  );

  const successful = transactions.filter(
    (item) => item.status === "success"
  ).length;

  const failed = transactions.filter(
    (item) => item.status === "failed" || item.status === "timeout"
  ).length;

  return (
    <div className="mx-auto max-w-5xl">

      <div className="mb-8">
        <p className="text-sm font-semibold text-brand-foreground">
          OVERVIEW
        </p>

        <h1 className="mt-2 text-3xl font-bold text-foreground">
          Welcome to Payflow
        </h1>

        <p className="mt-2 text-muted-foreground">
          Manage and simulate your card payments.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">

        <StatCard
          title="Total transactions"
          value={transactions.length}
          icon={<History />}
        />

        <StatCard
          title="Successful"
          value={successful}
          icon={<ShieldCheck />}
        />

        <StatCard
          title="Failed / timed out"
          value={failed}
          icon={<CreditCard />}
        />

      </div>

      <div className="mt-8 rounded-3xl bg-gradient-to-br from-blue-950 to-blue-700 p-8 text-white shadow-lg">

        <p className="text-sm text-blue-200">
          PAYMENT WORKSPACE
        </p>

        <h2 className="mt-3 text-3xl font-bold">
          Ready to make a payment?
        </h2>

        <p className="mt-3 max-w-md text-sm text-blue-100">
          Experience card validation, gateway simulation and complete payment lifecycle handling.
        </p>

        <Link
          to="/checkout"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-blue-800 hover:bg-blue-50"
        >
          Start payment
          <ArrowRight size={18} />
        </Link>

      </div>

    </div>
  );
}

function StatCard({
  title,
  value,
  icon
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{title}</p>

        <span className="text-brand-foreground">{icon}</span>
      </div>

      <p className="mt-4 text-3xl font-bold text-foreground">
        {value}
      </p>

    </div>
  );
}
