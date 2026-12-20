"use client";

import { useState } from "react";
import Link from "next/link";
import { CreditCard, ReceiptText, Wallet } from "lucide-react";
import { useApi } from "@/lib/useApi";
import { endpoints } from "@/lib/api";
import { bdt, longDate } from "@/lib/format";
import { StatCard, StatusBadge } from "@/components/dashboard/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";

const tabs = ["ALL", "VALID", "FAILED", "CANCELLED"];

export function UserPayments() {
  const [status, setStatus] = useState("ALL");
  const { data: payments, loading, error } = useApi(endpoints.myPayments, { auth: true });

  const rows = payments || [];
  const visible = status === "ALL" ? rows : rows.filter((item) => item.status === status);
  const valid = rows.filter((item) => item.status === "VALID");
  const spent = valid.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  if (loading) return <Spinner label="Loading your payment history" />;
  if (error) return <div className="surface p-6 text-sm text-rose-700">{error.message}</div>;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Transactions" value={rows.length} hint="All payment attempts" icon={ReceiptText} />
        <StatCard label="Successful" value={valid.length} hint="Confirmed payments" icon={CreditCard} />
        <StatCard label="Amount paid" value={bdt(spent)} hint="Lifetime successful total" icon={Wallet} tone="gold" />
      </div>

      <div className="surface overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-6 py-5">
          <div>
            <h2 className="font-display text-xl text-forest">Payment history</h2>
            <p className="mt-1 text-xs text-muted">Every transaction tied to your pre-orders.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setStatus(tab)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  status === tab ? "bg-forest text-white" : "border border-line bg-white text-muted hover:border-leaf"
                }`}
              >
                {tab === "ALL" ? "All" : tab === "VALID" ? "Successful" : tab === "FAILED" ? "Failed" : "Cancelled"}
              </button>
            ))}
          </div>
        </div>

        {!visible.length ? (
          <div className="p-6">
            <EmptyState
              title="No transactions here"
              description={status === "ALL" ? "Your payment receipts will appear after checkout." : `You have no ${status.toLowerCase()} payments.`}
              action="Browse harvests"
              href="/batches"
            />
          </div>
        ) : (
          <div className="divide-y divide-line">
            {visible.map((payment) => (
              <article key={payment._id} className="flex flex-wrap items-center gap-4 px-6 py-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eaf2ea] text-leaf">
                  <CreditCard size={19} />
                </span>
                <div className="min-w-[12rem] flex-1">
                  <p className="text-sm font-semibold text-forest">{payment.cropName || "Harvest pre-order"}</p>
                  <p className="mt-1 break-all text-xs text-muted">Tran ID: {payment.tranId}</p>
                  <p className="mt-1 text-xs text-muted">{longDate(payment.createdAt)} · {payment.cardType || "SSLCommerz"}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-lg font-bold text-forest">{bdt(payment.amount)}</p>
                  <div className="mt-1"><StatusBadge value={payment.status} /></div>
                </div>
                <Link href={`/payment/success?tran_id=${encodeURIComponent(payment.tranId)}`} className="text-xs font-semibold text-leaf hover:underline">
                  Receipt
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
