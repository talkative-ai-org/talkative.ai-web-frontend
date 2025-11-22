"use client";

/**
 * AppBar Options Menu Component
 *
 * Dropdown menu with app bar configuration options including theme toggle and visibility control.
 * Uses shadcn/ui DropdownMenu component with custom actions.
 */

import { MoreVertical, Moon, Sun, EyeOff } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

/**
 * Props for the AppBarOptionsMenu component
 */
export interface AppBarOptionsMenuProps {
  /**
   * Callback when hide app bar is clicked
   */
  onHideAppBar?: () => void;

  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * AppBarOptionsMenu Component
 *
 * Provides a dropdown menu with the following options:
 * - Dark Mode Toggle (with icon)
 * - Hide AppBar
 *
 * @example
 * ```tsx
 * <AppBarOptionsMenu onHideAppBar={handleHide} />
 * ```
 */
export function AppBarOptionsMenu({
  onHideAppBar,
  className,
}: AppBarOptionsMenuProps) {
  const { theme, setTheme } = useTheme();
  const isDarkMode = theme === "dark";

  const handleToggleTheme = () => {
    setTheme(isDarkMode ? "light" : "dark");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn("h-10 w-10 rounded-full", className)}
          aria-label="App bar options"
        >
          <MoreVertical className="h-5 w-5" strokeWidth={2.5} />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-40">
        {/* Dark Mode Toggle */}
        <DropdownMenuItem
          onClick={handleToggleTheme}
          className="cursor-pointer py-2.5"
        >
          {isDarkMode ? (
            <>
              <Sun className="mr-3 h-4 w-4" strokeWidth={2.5} />
              <span>Light Mode</span>
            </>
          ) : (
            <>
              <Moon className="mr-3 h-4 w-4" strokeWidth={2.5} />
              <span>Dark Mode</span>
            </>
          )}
        </DropdownMenuItem>

        <DropdownMenuSeparator className="my-1.5" />

        {/* Hide AppBar */}
        <DropdownMenuItem
          onClick={onHideAppBar}
          className="cursor-pointer py-2.5 text-muted-foreground"
        >
          <EyeOff className="mr-3 h-4 w-4" strokeWidth={2.5} />
          <span>Hide App Bar</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
