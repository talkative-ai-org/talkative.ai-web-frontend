"use client";

import React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  onSearch,
  placeholder = "Search vault keys...",
  className,
}: SearchBarProps) {
  return (
    <div className={`relative flex-1 max-w-md ${className || ""}`}>
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input
        type="text"
        placeholder={placeholder}
        onChange={(e) => onSearch(e.target.value)}
        className="pl-10 bg-muted/30 border-border/40 hover:bg-muted/50 focus:bg-background transition-all duration-200"
      />
    </div>
  );
}
