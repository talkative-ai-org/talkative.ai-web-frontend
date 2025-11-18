import { SidebarContextProvider } from "./sidebar-provider";

export function Provider({children}: {children: React.ReactNode}) {
return (
    <SidebarContextProvider>
        {children}
    </SidebarContextProvider>
)
}