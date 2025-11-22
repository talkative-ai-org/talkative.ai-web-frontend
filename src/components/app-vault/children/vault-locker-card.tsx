"use client";

import React from "react";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { VaultLockerActionsMenu } from "./vault-locker-actions-menu";
import { cn } from "@/lib/utils";

export interface VaultLocker {
  id: string;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface VaultLockerCardProps {
  vaultLocker: VaultLocker;
  onClick?: (vaultLocker: VaultLocker) => void;
  onEdit?: (vaultLocker: VaultLocker) => void;
  onDelete?: (vaultLocker: VaultLocker) => void;
  className?: string;
}

export function VaultLockerCard({
  vaultLocker,
  onClick,
  onEdit,
  onDelete,
  className,
}: VaultLockerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      whileHover={{ scale: 1.02 }}
      className={cn("h-full", className)}
    >
      <Card
        className="h-full cursor-pointer hover:shadow-lg transition-shadow duration-200 group"
        onClick={() => onClick?.(vaultLocker)}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Lock className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <CardTitle className="text-lg truncate">
                  {vaultLocker.name}
                </CardTitle>
              </div>
            </div>
            {onEdit && onDelete && (
              <VaultLockerActionsMenu
                vaultLocker={vaultLocker}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            )}
          </div>
        </CardHeader>
        <CardContent>
          <CardDescription className="line-clamp-2 min-h-[2.5rem]">
            {vaultLocker.description || "No description provided"}
          </CardDescription>
          <div className="mt-4 pt-4 border-t border-border/40">
            <p className="text-xs text-muted-foreground">
              Created {new Date(vaultLocker.createdAt).toLocaleDateString()}
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
