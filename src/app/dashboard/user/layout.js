import { DashboardShell } from "@/components/dashboard/DashboardShell";

export default function UserDashboardLayout({ children }) {
  return (
    <DashboardShell
      role="user"
      title="Your farm-to-home space"
      description="Follow every pre-order from reservation to delivery."
    >
      {children}
    </DashboardShell>
  );
}
