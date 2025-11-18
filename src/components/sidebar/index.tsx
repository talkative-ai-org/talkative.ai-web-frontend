"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { SIDEBAR_MENU } from "@/constants/sidebar-constants";
import { Settings, User } from "lucide-react";
import SidebarLogo from "./children/sidebar-logo";
import { HoverMenuItem } from "./children/hover-menu-item";

export function SidebarContainer() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex items-center justify-between gap-2 group-data-[collapsible=icon]:justify-center">
          <div className="group-data-[collapsible=icon]:hidden">
            <SidebarLogo />
          </div>
          <SidebarTrigger className="group-data-[collapsible=icon]:h-10 group-data-[collapsible=icon]:w-10" />
        </div>
      </SidebarHeader>

      <SidebarContent>
        {SIDEBAR_MENU.map((section, index) => (
          <div key={section.key}>
            {index > 0 && <SidebarSeparator className="my-2" />}
            <SidebarGroup className="space-y-1">
              <SidebarGroupLabel className="text-neutral-400 font-normal">
                {section.title}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="group-data-[collapsible=icon]:space-y-3">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    if (!Icon) return null;
                    return (
                      <SidebarMenuItem key={item.key}>
                        <HoverMenuItem
                          href={item.href}
                          icon={Icon}
                          title={item.title}
                          description={item.description}
                        />
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </div>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-2">
        <SidebarMenu className="group-data-[collapsible=icon]:space-y-3">
          <SidebarMenuItem>
            <HoverMenuItem
              href="/settings"
              icon={Settings}
              title="Settings"
              description="Manage your application settings"
            />
          </SidebarMenuItem>
          <SidebarMenuItem>
            <HoverMenuItem
              href="/profile"
              icon={User}
              title="User Profile"
              description="View and edit your profile"
            />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
