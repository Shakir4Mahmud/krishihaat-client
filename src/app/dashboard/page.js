"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { dashboardPath } from "@/lib/constants";
import { Spinner } from "@/components/ui/Spinner";

export default function DashboardIndex() {
  const router = useRouter();
  const { user, loading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!isAuthenticated) router.replace("/login?next=/dashboard");
    else router.replace(dashboardPath(user.role));
  }, [isAuthenticated, loading, router, user]);

  return <div className="mx-auto max-w-7xl px-5 py-16"><Spinner label="Opening your dashboard" /></div>;
}
