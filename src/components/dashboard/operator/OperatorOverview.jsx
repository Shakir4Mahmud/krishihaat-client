"use client";

import Link from "next/link";
import { AlertCircle, Boxes, ClipboardList, PackageCheck, Wallet } from "lucide-react";
import { useApi } from "@/lib/useApi";
import { endpoints } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { bdt, labelFor, shortDate } from "@/lib/format";
import { StatCard, StatusBadge } from "@/components/dashboard/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonGrid } from "@/components/ui/Spinner";
import { CropImage } from "@/components/ui/CropImage";

export function OperatorOverview() {
  const { user } = useAuth();
  const { data: stats, loading: statsLoading, error: statsError } = useApi(endpoints.operatorStats, { auth: true });
  const { data: batches, loading: batchesLoading } = useApi(endpoints.myBatches, { auth: true });

  if (statsLoading || batchesLoading) return <SkeletonGrid count={4} />;
  if (statsError) return <div className="surface p-6 text-sm text-rose-700">{statsError.message}</div>;

  return (
    <div className="space-y-7">
      {!user?.isVerified && (
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
          <AlertCircle size={19} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Your grower account is awaiting verification</p>
            <p className="mt-1">An admin will review your farm details. You can prepare batches, but publishing is enabled after approval.</p>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total batches" value={stats?.totalBatches || 0} hint="Published harvests" icon={Boxes} />
        <StatCard label="Open batches" value={stats?.openBatches || 0} hint="Accepting pre-orders" icon={ClipboardList} />
        <StatCard label="Harvest sold" value={`${stats?.totalKgSold || 0} kg`} hint="Across all batches" icon={PackageCheck} />
        <StatCard label="Revenue" value={bdt(stats?.totalRevenue)} hint="Successful payments" icon={Wallet} tone="gold" />
      </div>

      <div className="surface overflow-hidden">
        <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-5">
          <div>
            <h2 className="font-display text-xl text-forest">Your recent batches</h2>
            <p className="mt-1 text-xs text-muted">Keep your stock and dispatch status up to date.</p>
          </div>
          <Link href="/dashboard/operator/new-batch" className="btn-primary !py-2 !text-xs">Add a batch</Link>
        </div>

        {!batches?.length ? (
          <div className="p-6">
            <EmptyState
              title="No harvests published yet"
              description="Add your first batch so buyers can reserve it before harvest day."
              action="Publish a harvest"
              href="/dashboard/operator/new-batch"
            />
          </div>
        ) : (
          <div className="divide-y divide-line">
            {batches.slice(0, 6).map((batch) => {
              const sold = batch.totalKg - batch.availableKg;
              const percent = batch.totalKg ? Math.round((sold / batch.totalKg) * 100) : 0;
              return (
                <div key={batch._id} className="flex flex-wrap items-center gap-4 px-6 py-4">
                  <CropImage src={batch.image || "/images/products/mango.jpg"} alt="" className="h-14 w-16 rounded-lg object-cover" />
                  <div className="min-w-[12rem] flex-1">
                    <p className="text-sm font-semibold text-forest">{batch.title}</p>
                    <p className="mt-1 text-xs text-muted">
                      {labelFor(batch.category)} · {batch.district} · Harvest {shortDate(batch.harvestDate)}
                    </p>
                    <div className="mt-2 h-1.5 w-36 overflow-hidden rounded-full bg-cream">
                      <div className="h-full rounded-full bg-leaf" style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                  <p className="text-sm text-muted">{sold}/{batch.totalKg} kg sold</p>
                  <StatusBadge value={batch.status} />
                  <Link href={`/dashboard/operator/batches/${batch._id}`} className="text-xs font-semibold text-leaf hover:underline">
                    Manage
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
