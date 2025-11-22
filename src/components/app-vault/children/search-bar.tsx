"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

/**
 * SearchBar Component
 *
 * A minimalistic, modern search bar used in the vault locker page.
 * It accepts a callback that receives the current search query.
 */
export interface SearchBarProps {
  /**
   * Called whenever the user changes the search query.
   * The query string is trimmed.
   */
  onSearch?: (query: string) => void;
  /**
   * Optional placeholder text.
   */
  placeholder?: string;
}

export function SearchBar({ onSearch, placeholder = "Search vault lockers..." }: SearchBarProps) {
  const [value, setValue] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value;
    setValue(q);
    onSearch?.(q.trim());
  };

  return (
    <div className="flex items-center w-full">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/60" />
        <Input
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          className="pl-10 pr-4 py-2.5 rounded-lg border border-border/40 bg-muted/30 hover:bg-muted/50 focus:bg-background focus:border-primary/50 transition-all duration-200 w-full shadow-sm"
        />
      </div>
    </div>
  );
}
