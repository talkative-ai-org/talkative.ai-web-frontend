"use client";

/**
 * Notification Button Component
 *
 * Displays a notification bell icon with an indicator badge for unread notifications.
 * Part of the AppBar action items.
 */

import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Props for the NotificationButton component
 */
export interface NotificationButtonProps {
  /**
   * Number of unread notifications
   * @default 0
   */
  count?: number;

  /**
   * Click handler for the notification button
   */
  onClick?: () => void;

  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * NotificationButton Component
 *
 * Renders a bell icon with an optional notification badge.
 * Displays a red indicator dot when there are unread notifications.
 *
 * @example
 * ```tsx
 * <NotificationButton count={5} onClick={handleNotificationClick} />
 * ```
 */
export function NotificationButton({
  count = 0,
  onClick,
  className,
}: NotificationButtonProps) {
  const hasNotifications = count > 0;

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={onClick}
      className={cn("relative h-10 w-10 rounded-full", className)}
      aria-label={
        hasNotifications
          ? `${count} unread notification${count > 1 ? "s" : ""}`
          : "Notifications"
      }
    >
      <Bell className="h-5 w-5" strokeWidth={2.5} />

      {/* Notification Badge */}
      {hasNotifications && (
        <span className="absolute top-1 right-1 flex h-2 w-2">
          <span className="relative inline-flex rounded-full h-2 w-2 bg-destructive" />
        </span>
      )}
    </Button>
  );
}
