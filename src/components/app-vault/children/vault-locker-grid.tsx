"use client";

import React from "react";
import { VaultLockerCard } from "./vault-locker-card";

export interface VaultLocker {
  id: string;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface VaultLockerGridProps {
  vaultLockers: VaultLocker[];
  onVaultLockerClick?: (vaultLocker: VaultLocker) => void;
  onEdit?: (vaultLocker: VaultLocker) => void;
  onDelete?: (vaultLocker: VaultLocker) => void;
}

export function VaultLockerGrid({
  vaultLockers,
  onVaultLockerClick,
  onEdit,
  onDelete,
}: VaultLockerGridProps) {
  if (vaultLockers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center py-12">
        <p className="text-lg font-medium text-muted-foreground">
          No vault lockers found
        </p>
        <p className="text-sm text-muted-foreground mt-2">
          Create your first vault locker to get started
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {vaultLockers.map((locker) => (
        <VaultLockerCard
          key={locker.id}
          vaultLocker={locker}
          onClick={onVaultLockerClick}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
