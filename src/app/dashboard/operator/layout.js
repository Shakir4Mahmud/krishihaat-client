import { DashboardShell } from "@/components/dashboard/DashboardShell";

export default function OperatorDashboardLayout({ children }) {
  return (
    <DashboardShell
      role="operator"
      title="Your grower workspace"
      description="Publish harvests, manage stock and keep buyers up to date."
    >
      {children}
    </DashboardShell>
  );
}
