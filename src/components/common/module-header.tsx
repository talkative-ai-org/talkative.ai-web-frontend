"use client";

/**
 * Module Header Component
 *
 * Common reusable header component for all module pages.
 * Displays the title and description with consistent spacing and styling.
 */

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Props for the ModuleHeader component
 */
export interface ModuleHeaderProps {
  /**
   * Module title to display
   */
  title: string;

  /**
   * Module description text
   */
  description: string;

  /**
   * Additional CSS classes to apply
   */
  className?: string;
}

/**
 * ModuleHeader Component
 *
 * Renders a reusable module header with title and description.
 * Features smooth fade-in animation on mount and consistent spacing.
 *
 * @example
 * ```tsx
 * <ModuleHeader
 *   title="Vault Locker"
 *   description="Securely store and manage your sensitive data."
 * />
 * ```
 */
export function ModuleHeader({
  title,
  description,
  className,
}: ModuleHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn("space-y-2 mb-8 mt-4", className)}
    >
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="text-muted-foreground">{description}</p>
    </motion.div>
  );
}
