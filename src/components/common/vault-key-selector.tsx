"use client";

import React, { useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { vaultLockerService, vaultKeyService } from "@/lib/api";
import type { VaultLocker, VaultKey } from "@/types/vault.types";

interface VaultKeySelectorProps {
  selectedLockerId: string | null;
  selectedKeyId: string | null;
  onLockerChange: (lockerId: string | null) => void;
  onKeyChange: (keyId: string | null) => void;
  disabled?: boolean;
}

export function VaultKeySelector({
  selectedLockerId,
  selectedKeyId,
  onLockerChange,
  onKeyChange,
  disabled = false,
}: VaultKeySelectorProps) {
  const [lockers, setLockers] = useState<VaultLocker[]>([]);
  const [keys, setKeys] = useState<VaultKey[]>([]);

  // Fetch vault lockers
  const { data: lockersData } = useQuery({
    queryKey: ["vaultLockers"],
    queryFn: () => vaultLockerService.listVaultLockers(),
  });

  // Fetch vault keys for selected locker
  const { data: keysData } = useQuery({
    queryKey: ["vaultKeys", selectedLockerId],
    queryFn: () =>
      selectedLockerId
        ? vaultKeyService.listVaultKeys({ lockerId: selectedLockerId })
        : Promise.resolve([]),
    enabled: !!selectedLockerId,
  });

  useEffect(() => {
    if (lockersData) {
      setLockers(lockersData);
    }
  }, [lockersData]);

  useEffect(() => {
    if (keysData) {
      setKeys(keysData);
    } else {
      setKeys([]);
    }
  }, [keysData]);

  const handleLockerChange = (lockerId: string) => {
    const actualLockerId = lockerId === "__NONE__" ? null : lockerId;
    onLockerChange(actualLockerId);
    onKeyChange(null); // Reset key selection when locker changes
  };

  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Vault Locker Selection */}
      <div className="space-y-2">
        <Label htmlFor="vaultLocker">Vault Locker (Optional)</Label>
        <Select
          value={selectedLockerId || "__NONE__"}
          onValueChange={handleLockerChange}
          disabled={disabled}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select locker" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="__NONE__">None</SelectItem>
            {lockers.map((locker) => (
              <SelectItem key={locker.id} value={locker.id}>
                {locker.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">
          Select a vault locker to choose an API key
        </p>
      </div>

      {/* Vault Key Selection */}
      <div className="space-y-2">
        <Label htmlFor="vaultKey">API Key {selectedLockerId && "*"}</Label>
        <Select
          value={selectedKeyId || "__NO_KEY__"}
          onValueChange={(value) => onKeyChange(value === "__NO_KEY__" ? null : value)}
          disabled={disabled || !selectedLockerId}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder={selectedLockerId ? "Select API key" : "Select locker first"} />
          </SelectTrigger>
          <SelectContent>
            {!selectedLockerId ? (
              <SelectItem value="__NO_KEY__" disabled>
                Select a locker first
              </SelectItem>
            ) : keys.length === 0 ? (
              <SelectItem value="__NO_KEY__" disabled>
                No keys in this locker
              </SelectItem>
            ) : (
              <>
                <SelectItem value="__NO_KEY__">None</SelectItem>
                {keys.map((key) => (
                  <SelectItem key={key.id} value={key.id}>
                    {key.name}
                  </SelectItem>
                ))}
              </>
            )}
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">
          {selectedLockerId ? "Select the API key to use" : "Locker required"}
        </p>
      </div>
    </div>
  );
}
