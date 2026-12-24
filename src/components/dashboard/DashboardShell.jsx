"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CropImage } from "@/components/ui/CropImage";
import { usePathname, useRouter } from "next/navigation";
import {
  BadgeCheck,
  Home,
  PanelLeft,
  Boxes,
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  Leaf,
  PlusCircle,
  ReceiptText,
  Settings,
  ShieldCheck,
  Sprout,
  Users,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { dashboardPath } from "@/lib/constants";
import { badgeClass, initials, labelFor } from "@/lib/format";
import { Spinner } from "@/components/ui/Spinner";

const navigation = {
  user: [
    { href: "/dashboard/user", label: "Overview", icon: LayoutDashboard, exact: true },
    { href: "/dashboard/user/orders", label: "My orders", icon: ClipboardList },
    { href: "/dashboard/user/payments", label: "Payments", icon: CreditCard },
  ],
  operator: [
    { href: "/dashboard/operator", label: "Overview", icon: LayoutDashboard, exact: true },
    { href: "/dashboard/operator/new-batch", label: "Add a batch", icon: PlusCircle },
    { href: "/dashboard/operator/batches", label: "My batches", icon: Sprout },
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard, exact: true },
    { href: "/dashboard/admin/crops", label: "Crops", icon: Leaf },
    { href: "/dashboard/admin/users", label: "Users & operators", icon: Users },
    { href: "/dashboard/admin/batches", label: "All batches", icon: Boxes },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: ReceiptText },
  ],
};

export function DashboardShell({ role, title, description, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, isAuthenticated } = useAuth();
  const links = navigation[role] || [];
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const wrongRole = Boolean(
    isAuthenticated && user && role && user.role !== role && user.role !== "admin",
  );
  const redirectTo = loading
    ? ""
    : !isAuthenticated
      ? `/login?next=${encodeURIComponent(pathname)}`
      : wrongRole
        ? dashboardPath(user.role)
        : "";

  // Navigation is a side effect: trigger it after render instead of calling
  // router.replace while DashboardShell is still rendering.
  useEffect(() => {
    if (redirectTo) router.replace(redirectTo);
  }, [redirectTo, router]);

  if (loading) return <div className="mx-auto max-w-7xl px-5 py-16"><Spinner label="Checking your session" /></div>;

  if (!isAuthenticated) {
    return <div className="mx-auto max-w-7xl px-5 py-16"><Spinner label="Redirecting to sign in" /></div>;
  }

  if (wrongRole) {
    return <div className="mx-auto max-w-7xl px-5 py-16"><Spinner label="Redirecting to your dashboard" /></div>;
  }

  const isActive = (link) =>
    link.exact ? pathname === link.href : pathname.startsWith(link.href);

  return (
    <div className="w-full px-4 py-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row">
        <aside className={`${sidebarOpen ? "block" : "hidden"} shrink-0 lg:sticky lg:top-24 lg:w-64 lg:self-start`}>
          <div className="overflow-hidden rounded-3xl bg-[#07130e] p-3 text-white shadow-2xl">
            <div className="border-b border-white/10 px-3 py-4">
              <p className="text-xs font-bold text-[#d4ee7a]">{labelFor(role || user.role)} space</p>
              <div className="mt-3 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-leaf text-sm font-bold text-white">
                  {initials(user.name)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">{user.name}</p>
                  <span className={`badge mt-1 ${badgeClass(user.role)}`}>{labelFor(user.role)}</span>
                </div>
              </div>
              {user.role === "operator" && (
                <p className="mt-3 flex items-center gap-1.5 text-xs text-white/60">
                  <BadgeCheck size={13} className={user.isVerified ? "text-leaf" : "text-amber-500"} />
                  {user.isVerified ? "Verified grower" : "Pending verification"}
                </p>
              )}
            </div>

            <nav className="mt-2 space-y-1" aria-label="Dashboard navigation">
              {links.map(({ href, label, icon: Icon, exact }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive({ href, exact }) ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                    isActive({ href, exact })
                      ? "bg-[#d4ee7a] text-[#07130e]"
                      : "text-white/70 hover:translate-x-1 hover:bg-white/10"
                  }`}
                >
                  <Icon size={17} /> {label}
                </Link>
              ))}
              <Link
                href="/dashboard/profile"
                aria-current={pathname === "/dashboard/profile" ? "page" : undefined}
                className={`mt-2 flex items-center gap-3 border-t border-white/10 px-4 pt-4 pb-2 text-sm font-medium transition ${pathname === "/dashboard/profile" ? "text-[#d4ee7a]" : "text-white/70 hover:text-white"}`}
              >
                <Settings size={17} /> My profile
              </Link>
            </nav>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <div className="surface mb-6 flex items-center justify-between gap-3 !rounded-2xl px-4 py-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="btn-ghost !px-3 !py-2" aria-label="Show or hide sidebar">
              <PanelLeft size={18} />
            </button>
            <div className="flex items-center gap-3">
              <Link href="/" className="btn-ghost !px-3 !py-2" aria-label="Back to home">
                <Home size={18} />
              </Link>
              {user.image ? (
                <CropImage src={user.image} alt={user.name} className="h-10 w-10 rounded-full object-cover" />
              ) : (
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-leaf text-sm font-bold text-white">{initials(user.name)}</span>
              )}
              <div className="hidden sm:block">
                <p className="text-sm font-bold text-forest">{user.name}</p>
                <p className="text-xs text-muted">{labelFor(user.role)}</p>
              </div>
            </div>
          </div>
          <motion.header
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-7 rounded-3xl bg-gradient-to-r from-[#07130e] to-[#1f6b3a] p-8 text-white"
          >
            <h1 className="font-display text-4xl font-bold">{title}</h1>
            {description && <p className="mt-2 text-white/75">{description}</p>}
          </motion.header>
          {children}
        </section>
      </div>
    </div>
  );
}

export function DashboardFallback() {
  return <div className="mx-auto max-w-7xl px-5 py-16"><Spinner label="Loading dashboard" /></div>;
}