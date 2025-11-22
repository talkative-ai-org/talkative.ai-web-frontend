"use client";

/**
 * AppBar Toggle Button Component
 *
 * A compact, animated button that appears when the app bar is minimized.
 * Clicking it expands the app bar back to full state.
 */

import React from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Props for the AppBarToggleButton component
 */
export interface AppBarToggleButtonProps {
  /**
   * Click handler to show the app bar
   */
  onClick?: () => void;

  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * AppBarToggleButton Component
 *
 * Displays a small circular button when the app bar is minimized.
 * Features smooth animations using framer-motion.
 *
 * @example
 * ```tsx
 * <AppBarToggleButton onClick={handleShow} />
 * ```
 */
export function AppBarToggleButton({
  onClick,
  className,
}: AppBarToggleButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      className={cn(
        "flex items-center justify-center h-10 w-10 bg-white dark:bg-background rounded-full shadow-md border border-border/40",
        "hover:shadow-lg hover:scale-110 active:scale-95 transition-all duration-200",
        "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
        className
      )}
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      exit={{ scale: 0, rotate: 180 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Show app bar"
    >
      <ChevronRight className="h-4 w-4 text-foreground" strokeWidth={2.5} />
    </motion.button>
  );
}
