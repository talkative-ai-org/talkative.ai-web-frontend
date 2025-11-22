import { ThemeProvider } from "./theme-provider";
import { AppBarProvider } from "./app-bar-provider";
import { SidebarContextProvider } from "./sidebar-provider";
import { QueryProvider } from "./query-provider";

export function Provider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <QueryProvider>
        <AppBarProvider>
          <SidebarContextProvider>{children}</SidebarContextProvider>
        </AppBarProvider>
      </QueryProvider>
    </ThemeProvider>
  );
}