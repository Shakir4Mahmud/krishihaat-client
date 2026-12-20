"use client";

import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BadgeCheck, Boxes, CircleDollarSign, Users } from "lucide-react";
import { useApi } from "@/lib/useApi";
import { endpoints } from "@/lib/api";
import { bdt } from "@/lib/format";
import { StatCard } from "@/components/dashboard/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";

const chartCard = "surface p-6 sm:p-7";

export function AdminOverview() {
  const { data: stats, loading: statsLoading, error: statsError } = useApi(endpoints.adminStats, { auth: true });
  const { data: users, loading: usersLoading } = useApi(endpoints.adminUsers, { auth: true });
  const { data: batches, loading: batchesLoading } = useApi(endpoints.adminBatches, { auth: true });

  if (statsLoading || usersLoading || batchesLoading) return <Spinner label="Loading marketplace analytics" />;
  if (statsError) return <div className="surface p-6 text-sm text-rose-700">{statsError.message}</div>;

  const pending = (users?.users || []).filter((user) => user.role === "operator" && !user.isVerified);
  const revenueByCrop = stats?.revenueByCrop || [];
  const monthlyOrders = stats?.monthlyOrders || [];

  return (
    <div className="space-y-7">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total revenue" value={bdt(stats?.totalRevenue)} hint="Valid gateway payments" icon={CircleDollarSign} tone="gold" />
        <StatCard label="Accounts" value={users?.stats?.totalUsers || 0} hint={`${users?.stats?.totalOperators || 0} growers`} icon={Users} />
        <StatCard label="Pending growers" value={users?.stats?.pendingOperators || 0} hint="Awaiting verification" icon={BadgeCheck} />
        <StatCard label="Harvest batches" value={batches?.length || 0} hint="Across every status" icon={Boxes} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className={chartCard}>
          <h2 className="font-display text-xl text-forest">Revenue by crop</h2>
          <p className="mt-1 text-xs text-muted">Aggregated only from successful payments.</p>
          {!revenueByCrop.length ? (
            <div className="mt-4"><EmptyState title="No revenue yet" description="Successful checkout payments will appear here." /></div>
          ) : (
            <div className="mt-6 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueByCrop} margin={{ top: 8, right: 8, bottom: 0, left: -12 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e7e5df" vertical={false} />
                  <XAxis dataKey="category" tick={{ fontSize: 11, fill: "#6b756c" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#6b756c" }} />
                  <Tooltip formatter={(value) => bdt(value)} />
                  <Bar dataKey="revenue" fill="#2f6b46" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>

        <section className={chartCard}>
          <h2 className="font-display text-xl text-forest">Orders per month</h2>
          <p className="mt-1 text-xs text-muted">All reservations, grouped by creation month.</p>
          {!monthlyOrders.length ? (
            <div className="mt-4"><EmptyState title="No orders yet" description="Buyer pre-orders will be grouped here automatically." /></div>
          ) : (
            <div className="mt-6 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyOrders} margin={{ top: 8, right: 8, bottom: 0, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e7e5df" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#6b756c" }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: "#6b756c" }} />
                  <Tooltip />
                  <Bar dataKey="orders" fill="#c9932a" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </section>
      </div>

      <section className="surface overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <div>
            <h2 className="font-display text-xl text-forest">Growers awaiting review</h2>
            <p className="mt-1 text-xs text-muted">Verify an account before it can publish harvests.</p>
          </div>
          <Link href="/dashboard/admin/users" className="text-sm font-semibold text-leaf hover:underline">Review all</Link>
        </div>
        {!pending.length ? (
          <div className="p-6"><EmptyState title="All caught up" description="No grower accounts are waiting for verification." /></div>
        ) : (
          <div className="divide-y divide-line">
            {pending.slice(0, 5).map((user) => (
              <div key={user._id} className="flex flex-wrap items-center gap-4 px-6 py-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-sm font-bold text-indigo-700">
                  {user.name.slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-[12rem] flex-1">
                  <p className="text-sm font-semibold text-forest">{user.name}</p>
                  <p className="text-xs text-muted">{user.email} · {user.district}</p>
                </div>
                <p className="text-xs text-muted">{user.farmName || "Farm not specified"}</p>
                <Link href="/dashboard/admin/users" className="text-xs font-semibold text-leaf hover:underline">Review</Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
