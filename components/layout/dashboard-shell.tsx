
import type { ReactNode } from "react";

import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppHeader } from "@/components/layout/app-header";



type NavigationItem = {
  title: string;
  url: string;
  icon: string;
};

type NavigationSection = {
  title: string;
  items: NavigationItem[];
};

interface DashboardShellProps {
  children: ReactNode;
  navigationItems?: NavigationSection[];
  portalLabel?: string;
  homeHref?: string;
}

export function DashboardShell({
  children,
  navigationItems,
  portalLabel,
  homeHref,
}: DashboardShellProps) {
  return (
    <SidebarProvider defaultOpen>
      <AppSidebar
        navigationItems={navigationItems}
        portalLabel={portalLabel}
        homeHref={homeHref}
      />

      <SidebarInset>
        <AppHeader />

        <main className="flex flex-1 flex-col gap-4 p-4 md:gap-6 md:p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
