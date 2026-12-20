"use client";

import { useState } from "react";
import { useApi } from "@/lib/useApi";
import { endpoints } from "@/lib/api";
import { bdt, longDate } from "@/lib/format";
import { StatCard, StatusBadge } from "@/components/dashboard/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";

const tabs = ["all", "VALID", "FAILED", "CANCELLED"];

export function AdminTransactions() {
  const [status, setStatus] = useState("all");
  const path = status === "all" ? endpoints.allPayments : `${endpoints.allPayments}?status=${status}`;
  const { data: stats, loading: statsLoading } = useApi(endpoints.adminStats, { auth: true });
  const { data, loading, error } = useApi(path, { auth: true });

  if (loading || statsLoading) return <Spinner label="Loading transactions" />;
  if (error) return <div className="surface p-6 text-sm text-rose-700">{error.message}</div>;

  const payments = data?.payments || [];
  const topCrop = stats?.revenueByCrop?.[0];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Gross revenue" value={bdt(data?.totalRevenue || stats?.totalRevenue)} hint="Valid payments only" tone="gold" />
        <StatCard label="Transactions shown" value={payments.length} hint="Filtered view below" />
        <StatCard label="Top crop" value={topCrop?.category || "—"} hint={topCrop ? `${bdt(topCrop.revenue)} earned` : "No revenue yet"} />
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setStatus(tab)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              status === tab ? "bg-forest text-white" : "border border-line bg-white text-muted hover:border-leaf"
            }`}
          >
            {tab === "all" ? "All" : tab === "VALID" ? "Successful" : tab === "FAILED" ? "Failed" : "Cancelled"}
          </button>
        ))}
      </div>

      {!payments.length ? (
        <EmptyState title="No transactions in this view" description="Gateway attempts from buyers will be recorded here." />
      ) : (
        <div className="surface overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[56rem] text-left text-sm">
              <thead className="border-b border-line bg-cream/60 text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-6 py-4 font-semibold">Transaction</th>
                  <th className="px-4 py-4 font-semibold">Buyer</th>
                  <th className="px-4 py-4 font-semibold">Grower</th>
                  <th className="px-4 py-4 font-semibold">Amount</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {payments.map((payment) => (
                  <tr key={payment._id} className="hover:bg-cream/40">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-forest">{payment.cropName || "Harvest order"}</p>
                      <p className="mt-0.5 break-all text-xs text-muted">{payment.tranId}</p>
                    </td>
                    <td className="px-4 py-4 text-muted">{payment.buyerEmail}</td>
                    <td className="px-4 py-4 text-muted">{payment.operatorEmail}</td>
                    <td className="px-4 py-4 font-semibold text-forest">{bdt(payment.amount)}</td>
                    <td className="px-4 py-4"><StatusBadge value={payment.status} /></td>
                    <td className="px-6 py-4 text-xs text-muted">{longDate(payment.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
