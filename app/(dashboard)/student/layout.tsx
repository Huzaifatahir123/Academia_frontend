
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { studentNavigationItems ,} from "@/features/dashboard/config/navigation";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
      navigationItems={studentNavigationItems}
      portalLabel="Student Portal"
      homeHref="/student/dashboard"
    >
      {children}
    </DashboardShell>
  );
}
