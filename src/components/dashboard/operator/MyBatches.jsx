"use client";

import { useState } from "react";
import Link from "next/link";
import { useApi } from "@/lib/useApi";
import { endpoints } from "@/lib/api";
import { bdt, shortDate } from "@/lib/format";
import { StatusBadge } from "@/components/dashboard/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";
import { CropImage } from "@/components/ui/CropImage";

const tabs = ["all", "open", "dispatched", "delivered", "cancelled"];

export function MyBatches() {
  const [status, setStatus] = useState("all");
  const { data: batches, loading, error } = useApi(endpoints.myBatches, { auth: true });

  const visible = status === "all" ? batches || [] : (batches || []).filter((batch) => batch.status === status);

  if (loading) return <Spinner label="Loading your batches" />;
  if (error) return <div className="surface p-6 text-sm text-rose-700">{error.message}</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setStatus(tab)}
              className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${
                status === tab ? "bg-forest text-white" : "border border-line bg-white text-muted hover:border-leaf"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <Link href="/dashboard/operator/new-batch" className="btn-primary !py-2 !text-xs">Add a batch</Link>
      </div>

      {!visible.length ? (
        <EmptyState
          title="Nothing in this view"
          description={status === "all" ? "Publish a harvest to start receiving pre-orders." : `You have no ${status} batches.`}
          action="Publish a harvest"
          href="/dashboard/operator/new-batch"
        />
      ) : (
        <div className="surface overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[52rem] text-left text-sm">
              <thead className="border-b border-line bg-cream/60 text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-6 py-4 font-semibold">Harvest</th>
                  <th className="px-4 py-4 font-semibold">Harvest date</th>
                  <th className="px-4 py-4 font-semibold">Stock</th>
                  <th className="px-4 py-4 font-semibold">Price</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {visible.map((batch) => (
                  <tr key={batch._id} className="hover:bg-cream/40">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <CropImage src={batch.image || "/images/products/mango.jpg"} alt="" className="h-11 w-12 rounded-lg object-cover" />
                        <div>
                          <p className="font-semibold text-forest">{batch.title}</p>
                          <p className="mt-0.5 text-xs text-muted">{batch.cropName} · {batch.district}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-muted">{shortDate(batch.harvestDate)}</td>
                    <td className="px-4 py-4 text-muted">{batch.availableKg}/{batch.totalKg} kg</td>
                    <td className="px-4 py-4 font-semibold text-forest">{bdt(batch.pricePerKg)}/kg</td>
                    <td className="px-4 py-4"><StatusBadge value={batch.status} /></td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-4 text-xs font-semibold text-leaf">
                        <Link href={`/dashboard/operator/batches/${batch._id}`}>Manage</Link>
                        <Link href={`/batches/${batch._id}`}>Public view</Link>
                      </div>
                    </td>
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
