import { SidebarContainer } from "@/components/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { SidebarContextProviderProps } from "@/types/sidebar-types";

export function SidebarContextProvider({
  children,
  defaultOpen,
}: SidebarContextProviderProps) {
  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <SidebarContainer />
      <main>{children}</main>
    </SidebarProvider>
  );
}
