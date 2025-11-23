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
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { SIDEBAR_MENU } from "@/constants/sidebar-constants";
import { Settings, User, ChevronRight } from "lucide-react";
import SidebarLogo from "./children/sidebar-logo";
import { HoverMenuItem } from "./children/hover-menu-item";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function SidebarContainer() {
  const pathname = usePathname();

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

                    // If item has sub-items, render as collapsible
                    if (item.subItems && item.subItems.length > 0) {
                      const hasActiveSubItem = item.subItems.some(
                        (subItem) => pathname === subItem.href
                      );
                      
                      return (
                        <Collapsible key={item.key} defaultOpen className="group/collapsible">
                          <SidebarMenuItem>
                            <CollapsibleTrigger asChild>
                              <SidebarMenuButton 
                                className="gap-5"
                                isActive={hasActiveSubItem}
                              >
                                <Icon
                                  size={20}
                                  strokeWidth={2.5}
                                  className="shrink-0"
                                />
                                <span className="text-[15px] font-medium">
                                  {item.title}
                                </span>
                                <ChevronRight className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                              </SidebarMenuButton>
                            </CollapsibleTrigger>
                            <CollapsibleContent>
                              <SidebarMenuSub className="gap-4 mt-1">
                                {item.subItems.map((subItem) => {
                                  const SubIcon = subItem.icon;
                                  const isActive = pathname === subItem.href;
                                  
                                  return (
                                    <SidebarMenuSubItem key={subItem.key}>
                                      <SidebarMenuSubButton asChild isActive={isActive}>
                                        <Link href={subItem.href}>
                                          {SubIcon && <SubIcon size={16} />}
                                          <span>{subItem.title}</span>
                                        </Link>
                                      </SidebarMenuSubButton>
                                    </SidebarMenuSubItem>
                                  );
                                })}
                              </SidebarMenuSub>
                            </CollapsibleContent>
                          </SidebarMenuItem>
                        </Collapsible>
                      );
                    }

                    // Regular item without sub-items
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
