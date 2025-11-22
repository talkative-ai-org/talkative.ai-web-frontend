"use client";

/**
 * App Bar Component
 *
 * Modern, floating application bar with dynamic breadcrumb navigation and animated visibility toggle.
 * Features notifications, options menu, and smooth framer-motion animations.
 */

import React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

import { useAppBar } from "@/providers/app-bar-provider";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { NotificationButton } from "./children/notification-button";
import { AppBarOptionsMenu } from "./children/app-bar-options-menu";
import { AppBarToggleButton } from "./children/app-bar-toggle-button";
import { cn } from "@/lib/utils";

/**
 * Props for the AppBar component
 */
export interface AppBarProps {
  /**
   * Additional CSS classes to apply to the app bar
   */
  className?: string;

  /**
   * Additional content to render on the right side of the app bar
   */
  actions?: React.ReactNode;

  /**
   * Number of unread notifications
   * @default 0
   */
  notificationCount?: number;

  /**
   * Handler for notification button click
   */
  onNotificationClick?: () => void;
}

/**
 * AppBar Component
 *
 * Displays a modern, floating application bar with breadcrumb navigation.
 * Features animated hide/show functionality with a minimized toggle button.
 * Automatically syncs with the current route and sidebar menu structure.
 *
 * @example
 * ```tsx
 * // Basic usage
 * <AppBar />
 *
 * // With notifications
 * <AppBar notificationCount={5} onNotificationClick={handleClick} />
 *
 * // Custom styling
 * <AppBar className="px-8" />
 * ```
 */
export function AppBar({
  className,
  actions,
  notificationCount = 0,
  onNotificationClick,
}: AppBarProps) {
  const { breadcrumbs, config, isVisible, setIsVisible } = useAppBar();

  // Don't render anything if breadcrumbs are disabled
  if (config.showBreadcrumbs === false) {
    return null;
  }

  const handleHideAppBar = () => {
    setIsVisible(false);
  };

  const handleShowAppBar = () => {
    setIsVisible(true);
  };

  return (
    <header className={cn("sticky top-0 z-40 w-full px-4 pt-2.5", className)}>
      <AnimatePresence mode="wait">
        {isVisible ? (
          <motion.div
            key="appbar-full"
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, x: -100 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            className={cn(
              "flex items-center justify-between px-6 h-14 bg-white dark:bg-background rounded-xl shadow-md border border-border/40",
              "backdrop-blur-sm"
            )}
          >
            {/* Left: Breadcrumb Navigation */}
            <motion.div
              className="flex items-center gap-4 flex-1 min-w-0"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Breadcrumb>
                <BreadcrumbList>
                  {breadcrumbs.map((breadcrumb, index) => {
                    const isLast = index === breadcrumbs.length - 1;
                    const Icon = breadcrumb.icon;

                    return (
                      <React.Fragment key={`${breadcrumb.href}-${index}`}>
                        <BreadcrumbItem>
                          {isLast ? (
                            // Current page
                            <BreadcrumbPage className="flex items-center gap-2 font-medium">
                              {Icon && (
                                <Icon className="size-4 text-muted-foreground" />
                              )}
                              <span className="truncate">
                                {breadcrumb.label}
                              </span>
                            </BreadcrumbPage>
                          ) : (
                            // Linked breadcrumb
                            <BreadcrumbLink asChild>
                              <Link
                                href={breadcrumb.href!}
                                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                              >
                                {Icon && <Icon className="size-4" />}
                                <span className="truncate max-w-[120px] sm:max-w-none">
                                  {breadcrumb.label}
                                </span>
                              </Link>
                            </BreadcrumbLink>
                          )}
                        </BreadcrumbItem>

                        {/* Separator between breadcrumbs */}
                        {!isLast && <BreadcrumbSeparator />}
                      </React.Fragment>
                    );
                  })}
                </BreadcrumbList>
              </Breadcrumb>

              {/* Optional subtitle */}
              {config.subtitle && (
                <span className="hidden md:inline-block text-sm text-muted-foreground/70 border-l border-border/40 pl-4">
                  {config.subtitle}
                </span>
              )}
            </motion.div>

            {/* Right: Action buttons */}
            <motion.div
              className="flex items-center gap-1 ml-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
            >
              {/* Custom actions */}
              {actions}

              {/* Notification Button */}
              <NotificationButton
                count={notificationCount}
                onClick={onNotificationClick}
              />

              {/* Options Menu */}
              <AppBarOptionsMenu onHideAppBar={handleHideAppBar} />
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="appbar-minimized"
            initial={{ opacity: 0, scale: 0, x: -50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.5, x: -50 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
            }}
          >
            <AppBarToggleButton onClick={handleShowAppBar} />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/**
 * Export app-bar related utilities
 */
export { useAppBar } from "@/providers/app-bar-provider";
