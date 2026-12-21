"use client";

import Link from "next/link";
import { ArrowRight, ClipboardList, CreditCard, PackageCheck, Wallet } from "lucide-react";
import { useApi } from "@/lib/useApi";
import { endpoints } from "@/lib/api";
import { bdt, shortDate } from "@/lib/format";
import { StatCard, StatusBadge } from "@/components/dashboard/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonGrid } from "@/components/ui/Spinner";
import { CropImage } from "@/components/ui/CropImage";

export function UserOverview() {
  const { data: orders, loading: ordersLoading, error: ordersError } = useApi(endpoints.myOrders, { auth: true });
  const { data: payments } = useApi(endpoints.myPayments, { auth: true });

  const paid = payments?.filter((item) => item.status === "VALID") || [];
  const spent = paid.reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const confirmed = orders?.filter((item) => ["confirmed", "dispatched", "delivered"].includes(item.status)).length || 0;

  if (ordersLoading) return <SkeletonGrid count={4} />;
  if (ordersError) return <div className="surface p-6 text-sm text-rose-700">{ordersError.message}</div>;

  return (
    <div className="space-y-7">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total orders" value={orders?.length || 0} hint="All time" icon={ClipboardList} />
        <StatCard label="Confirmed harvests" value={confirmed} hint="Paid and reserved" icon={PackageCheck} />
        <StatCard label="Payments made" value={paid.length} hint="Successful transactions" icon={CreditCard} />
        <StatCard label="Total spent" value={bdt(spent)} hint="Across successful payments" icon={Wallet} tone="gold" />
      </div>

      <div className="surface overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <div>
            <h2 className="font-display text-xl text-forest">Recent pre-orders</h2>
            <p className="mt-1 text-xs text-muted">Your latest harvest reservations</p>
          </div>
          <Link href="/dashboard/user/orders" className="inline-flex items-center gap-1 text-sm font-semibold text-leaf hover:text-forest">
            View all <ArrowRight size={15} />
          </Link>
        </div>

        {!orders?.length ? (
          <div className="p-6">
            <EmptyState
              title="No pre-orders yet"
              description="Browse open harvests and reserve your first kilogram of fresh produce."
              action="Browse harvests"
              href="/batches"
            />
          </div>
        ) : (
          <div className="divide-y divide-line">
            {orders.slice(0, 5).map((order) => (
              <div key={order._id} className="flex flex-wrap items-center gap-4 px-6 py-4">
                <CropImage src={order.image || "/images/products/mango.jpg"} alt="" className="h-14 w-16 rounded-lg object-cover" />
                <div className="min-w-[12rem] flex-1">
                  <p className="text-sm font-semibold text-forest">{order.batchTitle}</p>
                  <p className="text-xs text-muted">{order.quantityKg} kg · {shortDate(order.harvestDate)}</p>
                </div>
                <p className="font-display text-lg font-bold text-forest">{bdt(order.totalAmount)}</p>
                <StatusBadge value={order.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
