"use client";

/**
 * Theme Provider
 *
 * Wraps the application with next-themes ThemeProvider for dark mode support.
 * Provides theme switching functionality across the entire app.
 */

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { type ThemeProviderProps } from "next-themes";

/**
 * Theme Provider Component
 *
 * Enables theme switching (light/dark mode) throughout the application.
 * Uses next-themes for persistent theme storage and system preference detection.
 *
 * @example
 * ```tsx
 * <ThemeProvider>
 *   <YourApp />
 * </ThemeProvider>
 * ```
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
