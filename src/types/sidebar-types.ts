

import { LucideIcon } from "lucide-react";

export interface SidebarContextProviderProps {
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export interface SidebarItem {
  key: string;
  title: string;
  href: string;
  icon?: LucideIcon;
  description?: string;
}

export interface SidebarGroup {
  key: string;
  title: string;
  items: SidebarItem[];
}

export type SidebarMenu = SidebarGroup[];