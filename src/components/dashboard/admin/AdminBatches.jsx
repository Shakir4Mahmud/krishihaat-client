"use client";

import { useState } from "react";
import Link from "next/link";
import { useApi } from "@/lib/useApi";
import { endpoints } from "@/lib/api";
import { bdt, labelFor, shortDate } from "@/lib/format";
import { StatusBadge } from "@/components/dashboard/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";
import { CropImage } from "@/components/ui/CropImage";

const tabs = ["all", "open", "dispatched", "delivered", "cancelled"];

export function AdminBatches() {
  const [status, setStatus] = useState("all");
  const path = status === "all" ? endpoints.adminBatches : `${endpoints.adminBatches}?status=${status}`;
  const { data: batches, loading, error } = useApi(path, { auth: true });

  if (loading) return <Spinner label="Loading all harvests" />;
  if (error) return <div className="surface p-6 text-sm text-rose-700">{error.message}</div>;

  return (
    <div className="space-y-6">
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

      {!batches?.length ? (
        <EmptyState title="No batches in this view" description="Grower-published harvests will appear here." />
      ) : (
        <div className="surface overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[58rem] text-left text-sm">
              <thead className="border-b border-line bg-cream/60 text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-6 py-4 font-semibold">Harvest</th>
                  <th className="px-4 py-4 font-semibold">Grower</th>
                  <th className="px-4 py-4 font-semibold">Stock</th>
                  <th className="px-4 py-4 font-semibold">Price</th>
                  <th className="px-4 py-4 font-semibold">Harvest date</th>
                  <th className="px-4 py-4 font-semibold">Status</th>
                  <th className="px-6 py-4 text-right font-semibold">View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {batches.map((batch) => (
                  <tr key={batch._id} className="hover:bg-cream/40">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <CropImage src={batch.image || "/images/products/mango.jpg"} alt="" className="h-11 w-12 rounded-lg object-cover" />
                        <div>
                          <p className="font-semibold text-forest">{batch.title}</p>
                          <p className="mt-0.5 text-xs text-muted">{labelFor(batch.category)} · {batch.district}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-forest">{batch.farmName}</p>
                      <p className="mt-0.5 text-xs text-muted">{batch.operatorEmail}</p>
                    </td>
                    <td className="px-4 py-4 text-muted">{batch.availableKg}/{batch.totalKg} kg</td>
                    <td className="px-4 py-4 font-semibold text-forest">{bdt(batch.pricePerKg)}/kg</td>
                    <td className="px-4 py-4 text-muted">{shortDate(batch.harvestDate)}</td>
                    <td className="px-4 py-4"><StatusBadge value={batch.status} /></td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/batches/${batch._id}`} target="_blank" className="text-xs font-semibold text-leaf hover:underline">
                        Public page
                      </Link>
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
