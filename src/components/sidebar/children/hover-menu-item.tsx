"use client";

import { useState } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import Link from "next/link";
import { LucideIcon } from "lucide-react";
import { usePathname } from "next/navigation";

interface HoverMenuItemProps {
  href: string;
  icon: LucideIcon;
  title: string;
  description?: string;
}

export function HoverMenuItem({ href, icon: Icon, title, description }: HoverMenuItemProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <div
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <SidebarMenuButton asChild className="gap-5" isActive={isActive}>
            <Link href={href}>
              <Icon
                size={20}
                strokeWidth={2.5}
                className="shrink-0"
                width={20}
                height={20}
                style={{ width: '20px', height: '20px', minWidth: '20px', minHeight: '20px' }}
              />
              <span className="text-[15px] font-medium">
                {title}
              </span>
            </Link>
          </SidebarMenuButton>
        </div>
      </PopoverTrigger>
      <PopoverContent
        side="right"
        align="start"
        className="w-auto p-3 group-data-[state=expanded]:hidden"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold">{title}</p>
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
