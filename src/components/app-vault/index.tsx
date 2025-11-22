"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { ModuleHeader, ConfirmDeleteDialog } from "@/components/common";
import { SearchBar } from "./children/search-bar";
import {
  VaultLockerCreateDialog,
  VaultLockerEditDialog,
  VaultLockerGrid,
} from "./children";
import { useVaultLocker } from "@/hooks/use-vault-locker";
import type { VaultLocker } from "@/types/vault-locker.types";

export function AppVaultPrimaryContainer() {
  const router = useRouter();
  const [selectedLocker, setSelectedLocker] = useState<VaultLocker | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [lockerToDelete, setLockerToDelete] = useState<VaultLocker | null>(null);

  const {
    vaultLockers,
    isLoading,
    control,
    Controller,
    handleSubmit,
    setValue,
    reset,
    createVaultLocker,
    updateVaultLocker,
    deleteVaultLocker,
    isCreating,
    isUpdating,
    isDeleting,
    formState: { errors },
  } = useVaultLocker({
    onCreateSuccess: (newLocker) => {
      toast.success("Vault locker created successfully", {
        description: `"${newLocker.name}" has been added to your vault lockers.`,
      });
    },
    onUpdateSuccess: (updatedLocker) => {
      toast.success("Vault locker updated successfully", {
        description: `"${updatedLocker.name}" has been updated.`,
      });
      setEditDialogOpen(false);
      setSelectedLocker(null);
    },
    onDeleteSuccess: () => {
      toast.success("Vault locker deleted successfully");
      setDeleteDialogOpen(false);
      setLockerToDelete(null);
    },
    onError: (error) => {
      toast.error("Operation failed", {
        description: error.message,
      });
    },
  });

  const handleVaultLockerClick = (vaultLocker: VaultLocker) => {
    router.push(`/vault/${vaultLocker.id}/${vaultLocker.name}`);
  };

  const handleEdit = (vaultLocker: VaultLocker) => {
    setSelectedLocker(vaultLocker);
    setValue("name", vaultLocker.name);
    setValue("description", vaultLocker.description || "");
    setEditDialogOpen(true);
  };

  const handleDelete = (vaultLocker: VaultLocker) => {
    setLockerToDelete(vaultLocker);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (lockerToDelete) {
      await deleteVaultLocker(lockerToDelete.id);
    }
  };

  const handleUpdateSubmit = async (data: { name: string; description: string }) => {
    if (selectedLocker) {
      await updateVaultLocker(selectedLocker.id, data);
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      <ModuleHeader
        title="Vault Locker"
        description="Securely store and manage your sensitive data with encrypted vault lockers. Create, organize, and access your protected information with ease."
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="flex-1 bg-white dark:bg-card rounded-xl shadow-sm border border-border/40 p-6 flex flex-col h-full"
      >
        <div className="flex items-center justify-between mb-8 space-x-4">
          <SearchBar onSearch={(q) => console.log("Search query:", q)} />
          <VaultLockerCreateDialog
            control={control}
            Controller={Controller}
            handleSubmit={handleSubmit}
            onSubmit={createVaultLocker}
            isCreating={isCreating}
            errors={errors}
          />
        </div>

        <div className="flex-1">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-muted-foreground">Loading vault lockers...</p>
            </div>
          ) : (
            <VaultLockerGrid
              vaultLockers={vaultLockers}
              onVaultLockerClick={handleVaultLockerClick}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </motion.div>

      {/* Edit Dialog */}
      <VaultLockerEditDialog
        vaultLocker={selectedLocker}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        control={control}
        Controller={Controller}
        handleSubmit={handleSubmit}
        onSubmit={handleUpdateSubmit}
        isUpdating={isUpdating}
        errors={errors}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDeleteDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={confirmDelete}
        title="Delete Vault Locker"
        itemName={lockerToDelete?.name || ""}
        itemType="vault locker"
        description="This will permanently delete this vault locker and all its contents. This action cannot be undone."
        isDeleting={isDeleting}
      />
    </div>
  );
}
