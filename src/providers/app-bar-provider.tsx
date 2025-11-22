"use client";

/**
 * App Bar Provider
 *
 * Manages global application bar state including dynamic breadcrumb navigation.
 * Automatically generates breadcrumbs based on the current route and sidebar menu structure.
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import { usePathname } from "next/navigation";
import { Home } from "lucide-react";

import { SIDEBAR_MENU } from "@/constants/sidebar-constants";
import type {
  AppBarContextValue,
  AppBarConfig,
  BreadcrumbItem,
  AppBarProviderProps,
} from "@/types/app-bar-types";

/**
 * App Bar Context
 */
const AppBarContext = createContext<AppBarContextValue | undefined>(undefined);

/**
 * Custom hook to access app bar context
 *
 * @throws {Error} When used outside of AppBarProvider
 * @returns {AppBarContextValue} The app bar context value
 *
 * @example
 * ```tsx
 * const { breadcrumbs, setConfig } = useAppBar();
 * ```
 */
export function useAppBar(): AppBarContextValue {
  const context = useContext(AppBarContext);

  if (context === undefined) {
    throw new Error("useAppBar must be used within AppBarProvider");
  }

  return context;
}

/**
 * Generates breadcrumb items from the current pathname
 *
 * @param pathname - Current route pathname
 * @returns Array of breadcrumb items
 */
function generateBreadcrumbsFromPath(pathname: string): BreadcrumbItem[] {
  // Home page
  if (pathname === "/") {
    return [{ label: "Home", href: "/", icon: Home }];
  }

  const breadcrumbs: BreadcrumbItem[] = [
    { label: "Home", href: "/", icon: Home },
  ];

  // Split pathname into segments
  const segments = pathname.split("/").filter(Boolean);

  // Build cumulative path for each segment
  let currentPath = "";

  segments.forEach((segment, index) => {
    currentPath += `/${segment}`;
    const isLast = index === segments.length - 1;

    // Find matching menu item from sidebar constants
    const menuItem = SIDEBAR_MENU.flatMap((group) => group.items).find(
      (item) => item.href === currentPath
    );

    if (menuItem) {
      // Use menu item details if found
      breadcrumbs.push({
        label: menuItem.title,
        href: isLast ? undefined : menuItem.href,
        icon: menuItem.icon,
      });
    } else {
      // Fallback: format segment as label
      const label = segment
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

      breadcrumbs.push({
        label,
        href: isLast ? undefined : currentPath,
      });
    }
  });

  return breadcrumbs;
}

/**
 * App Bar Provider Component
 *
 * Wraps the application to provide app bar context including dynamic breadcrumbs.
 * Automatically tracks route changes and updates breadcrumbs accordingly.
 *
 * @example
 * ```tsx
 * <AppBarProvider>
 *   <YourApp />
 * </AppBarProvider>
 * ```
 */
export function AppBarProvider({ children }: AppBarProviderProps) {
  const pathname = usePathname();

  const [config, setConfigState] = useState<AppBarConfig>({
    showBreadcrumbs: true,
  });

  const [customBreadcrumbs, setCustomBreadcrumbs] = useState<
    BreadcrumbItem[] | null
  >(null);

  const [isVisible, setIsVisible] = useState<boolean>(true);

  // Generate breadcrumbs based on pathname or custom config
  const breadcrumbs = useMemo<BreadcrumbItem[]>(() => {
    // Use custom breadcrumbs if provided in config
    if (config.customBreadcrumbs) {
      return config.customBreadcrumbs;
    }

    // Use manually set breadcrumbs if provided
    if (customBreadcrumbs) {
      return customBreadcrumbs;
    }

    // Auto-generate from pathname
    return generateBreadcrumbsFromPath(pathname);
  }, [pathname, config.customBreadcrumbs, customBreadcrumbs]);

  // Derive page title from breadcrumbs or config
  const pageTitle = useMemo<string>(() => {
    if (config.title) {
      return config.title;
    }

    const lastBreadcrumb = breadcrumbs[breadcrumbs.length - 1];
    return lastBreadcrumb?.label || "Dashboard";
  }, [breadcrumbs, config.title]);

  // Update breadcrumbs programmatically
  const setBreadcrumbs = useCallback((items: BreadcrumbItem[]) => {
    setCustomBreadcrumbs(items);
  }, []);

  // Update configuration
  const setConfig = useCallback((newConfig: AppBarConfig) => {
    setConfigState((prev) => ({ ...prev, ...newConfig }));
  }, []);

  // Reset custom breadcrumbs on pathname change (unless config overrides)
  useEffect(() => {
    if (!config.customBreadcrumbs) {
      setCustomBreadcrumbs(null);
    }
  }, [pathname, config.customBreadcrumbs]);

  const contextValue = useMemo<AppBarContextValue>(
    () => ({
      breadcrumbs,
      setBreadcrumbs,
      setConfig,
      config,
      pageTitle,
      isVisible,
      setIsVisible,
    }),
    [breadcrumbs, setBreadcrumbs, setConfig, config, pageTitle, isVisible]
  );

  return (
    <AppBarContext.Provider value={contextValue}>
      {children}
    </AppBarContext.Provider>
  );
}
