import { SidebarContainer } from "@/components/sidebar";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { SidebarContextProviderProps } from "@/types/sidebar-types";
import { AppBar } from "@/components/app-bar";

export function SidebarContextProvider({
  children,
  defaultOpen,
}: SidebarContextProviderProps) {
  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <SidebarContainer />
      <SidebarInset>
        <AppBar />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
