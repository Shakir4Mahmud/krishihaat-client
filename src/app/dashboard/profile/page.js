import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { ProfileSettings } from "@/components/dashboard/ProfileSettings";

export const metadata = {
  title: "My Profile",
};

export default function ProfilePage() {
  return (
    <DashboardShell title="My profile" description="Keep your contact and farm details current.">
      <ProfileSettings />
    </DashboardShell>
  );
}
