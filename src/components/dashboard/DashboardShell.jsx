"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BadgeCheck,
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
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-12">
      <div className="grid gap-8 lg:grid-cols-[15rem_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="surface overflow-hidden p-2">
            <div className="border-b border-line px-4 py-4">
              <p className="eyebrow">{labelFor(role || user.role)} space</p>
              <div className="mt-3 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-leaf text-sm font-bold text-white">
                  {initials(user.name)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-forest">{user.name}</p>
                  <span className={`badge mt-1 ${badgeClass(user.role)}`}>{labelFor(user.role)}</span>
                </div>
              </div>
              {user.role === "operator" && (
                <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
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
                      ? "bg-forest text-white"
                      : "text-muted hover:bg-cream hover:text-forest"
                  }`}
                >
                  <Icon size={17} /> {label}
                </Link>
              ))}
              <Link
                href="/dashboard/profile"
                aria-current={pathname === "/dashboard/profile" ? "page" : undefined}
                className={`mt-2 flex items-center gap-3 border-t border-line px-4 pt-4 text-sm font-medium transition ${pathname === "/dashboard/profile" ? "text-leaf" : "text-muted hover:text-forest"}`}
              >
                <Settings size={17} /> My profile
              </Link>
            </nav>
          </div>
          <div className="mt-4 rounded-xl bg-[#eaf2ea] p-4 text-xs leading-relaxed text-leaf">
            <ShieldCheck size={16} className="mb-2" />
            Each dashboard checks your JWT and role again on the server before returning data.
          </div>
        </aside>

        <section className="min-w-0">
          <header className="mb-7">
            <p className="eyebrow">Dashboard</p>
            <h1 className="mt-2 font-display text-3xl text-forest">{title}</h1>
            {description && <p className="mt-2 text-sm text-muted">{description}</p>}
          </header>
          {children}
        </section>
      </div>
    </div>
  );
}

export function DashboardFallback() {
  return <div className="mx-auto max-w-7xl px-5 py-16"><Spinner label="Loading dashboard" /></div>;
}
