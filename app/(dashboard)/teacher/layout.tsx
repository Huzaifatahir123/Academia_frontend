
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { teacherNavigationItems } from "@/features/dashboard/config/navigation";

export default function TeacherLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardShell
      navigationItems={teacherNavigationItems}
      portalLabel="Teacher Portal"
      homeHref="/teacher/dashboard"
    >
      {children}
    </DashboardShell>
  );
}
