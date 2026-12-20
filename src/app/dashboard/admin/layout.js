import { DashboardShell } from "@/components/dashboard/DashboardShell";

export default function AdminDashboardLayout({ children }) {
  return (
    <DashboardShell
      role="admin"
      title="Marketplace control room"
      description="Verify growers, curate crops and watch the numbers."
    >
      {children}
    </DashboardShell>
  );
}
