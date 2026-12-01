
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap } from "lucide-react";

import { navigationItems } from "@/features/dashboard/config/navigation";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      {/* School branding */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
  size="lg"
  tooltip="School Management"
  render={<Link href="/dashboard" />}
>
  <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
    <GraduationCap className="size-5" />
  </div>

  <div className="flex flex-col gap-0.5 leading-none">
    <span className="font-semibold">
      School Management
    </span>
    <span className="text-xs text-muted-foreground">
      Administration Portal
    </span>
  </div>
</SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent>
        {navigationItems.map((section) => (
          <SidebarGroup key={section.title}>
            <SidebarGroupLabel>
              {section.title}
            </SidebarGroupLabel>

            <SidebarMenu>
              {section.items.map((item) => {
                const isActive =
                  pathname === item.url ||
                  pathname.startsWith(`${item.url}/`);

                const Icon = item.icon;

                return (
                 <SidebarMenuButton
            isActive={isActive}
  tooltip={item.title}
  render={<Link href={item.url} />}
>
  <Icon />
  <span>{item.title}</span>
</SidebarMenuButton>
                );
              })}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>

      {/* Reserved for account-related actions */}
      <SidebarFooter />

      <SidebarRail />
    </Sidebar>
  );
}
