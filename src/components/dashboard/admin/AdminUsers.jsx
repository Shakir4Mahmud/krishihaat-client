"use client";

import { useState } from "react";
import { toast } from "sonner";
import { BadgeCheck, UserRoundCheck } from "lucide-react";
import { api, endpoints } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { useAuth } from "@/lib/auth-context";
import { initials, labelFor, shortDate } from "@/lib/format";
import { StatCard, StatusBadge } from "@/components/dashboard/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";

const tabs = ["all", "operator", "user", "admin"];

export function AdminUsers() {
  const { user: admin } = useAuth();
  const [role, setRole] = useState("all");
  const path = role === "all" ? endpoints.adminUsers : `${endpoints.adminUsers}?role=${role}`;
  const { data, loading, error, reload } = useApi(path, { auth: true });
  const [busyId, setBusyId] = useState(null);

  const verify = async (account, isVerified) => {
    setBusyId(account._id);
    try {
      await api(endpoints.verifyUser(account._id), { method: "PATCH", auth: true, body: { isVerified } });
      toast.success(isVerified ? `${account.name} is now verified` : "Verification removed");
      await reload();
    } catch (err) {
      toast.error(err.message || "Could not update verification");
    } finally {
      setBusyId(null);
    }
  };

  if (loading) return <Spinner label="Loading accounts" />;
  if (error) return <div className="surface p-6 text-sm text-rose-700">{error.message}</div>;

  const users = data?.users || [];
  const stats = data?.stats || {};

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Accounts" value={stats.totalUsers || 0} hint="Buyers, growers and admins" icon={UserRoundCheck} />
        <StatCard label="Growers" value={stats.totalOperators || 0} hint="Registered operators" icon={BadgeCheck} />
        <StatCard label="Pending review" value={stats.pendingOperators || 0} hint="Cannot publish yet" icon={BadgeCheck} tone="gold" />
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setRole(tab)}
            className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${
              role === tab ? "bg-forest text-white" : "border border-line bg-white text-muted hover:border-leaf"
            }`}
          >
            {tab === "user" ? "Buyers" : tab === "all" ? "All" : `${tab}s`}
          </button>
        ))}
      </div>

      {!users.length ? (
        <EmptyState title="No accounts here" description="Try another role filter." />
      ) : (
        <div className="surface overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[54rem] text-left text-sm">
              <thead className="border-b border-line bg-cream/60 text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-6 py-4 font-semibold">Account</th>
                  <th className="px-4 py-4 font-semibold">Role</th>
                  <th className="px-4 py-4 font-semibold">District</th>
                  <th className="px-4 py-4 font-semibold">Verification</th>
                  <th className="px-4 py-4 font-semibold">Joined</th>
                  <th className="px-6 py-4 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {users.map((account) => {
                  const isOperator = account.role === "operator";
                  return (
                    <tr key={account._id} className="hover:bg-cream/40">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf2ea] text-xs font-bold text-leaf">
                            {initials(account.name)}
                          </span>
                          <div>
                            <p className="font-semibold text-forest">{account.name}{account._id === admin?._id ? " (you)" : ""}</p>
                            <p className="mt-0.5 text-xs text-muted">{account.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4"><StatusBadge value={account.role} /></td>
                      <td className="px-4 py-4 text-muted">{account.district || "—"}</td>
                      <td className="px-4 py-4">
                        {isOperator ? (
                          <span className={`badge ${account.isVerified ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"}`}>
                            {account.isVerified ? "Verified" : "Pending"}
                          </span>
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-xs text-muted">{shortDate(account.createdAt)}</td>
                      <td className="px-6 py-4 text-right">
                        {isOperator ? (
                          <button
                            className="text-xs font-semibold text-leaf hover:underline disabled:opacity-50"
                            disabled={busyId === account._id}
                            onClick={() => verify(account, !account.isVerified)}
                          >
                            {busyId === account._id ? "Saving…" : account.isVerified ? "Remove verification" : "Verify grower"}
                          </button>
                        ) : (
                          <span className="text-xs text-muted">{labelFor(account.role)}</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
