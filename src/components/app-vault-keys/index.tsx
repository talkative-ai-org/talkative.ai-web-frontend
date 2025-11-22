"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModuleHeader, ConfirmDeleteDialog } from "@/components/common";
import {
  VaultKeyTable,
  VaultKeyCreateDialog,
  VaultKeyEditDialog,
  SearchBar,
} from "./children";
import { useVaultKey } from "@/hooks/use-vault-key";
import type { VaultKey } from "@/types/vault-key.types";

export function AppPrimaryVaultLockerContainer() {
  const params = useParams();
  const router = useRouter();
  const lockerId = params.vault_locker_id as string;
  const lockerName = decodeURIComponent(params.vault_locker_name as string);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedKey, setSelectedKey] = useState<VaultKey | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [keyToDelete, setKeyToDelete] = useState<VaultKey | null>(null);

  const {
    vaultKeys,
    isLoading,
    control,
    Controller,
    handleSubmit,
    setValue,
    createVaultKey,
    updateVaultKey,
    deleteVaultKey,
    isCreating,
    isUpdating,
    isDeleting,
    formState: { errors },
  } = useVaultKey({
    lockerId,
    onCreateSuccess: (newKey) => {
      toast.success("Vault key added successfully", {
        description: `"${newKey.name}" has been added to your vault.`,
      });
    },
    onUpdateSuccess: (updatedKey) => {
      toast.success("Vault key updated successfully", {
        description: `"${updatedKey.name}" has been updated.`,
      });
      setEditDialogOpen(false);
      setSelectedKey(null);
    },
    onDeleteSuccess: () => {
      toast.success("Vault key deleted successfully");
      setDeleteDialogOpen(false);
      setKeyToDelete(null);
    },
    onError: (error) => {
      toast.error("Operation failed", {
        description: error.message,
      });
    },
  });

  const filteredKeys = vaultKeys.filter((key) =>
    key.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEdit = (vaultKey: VaultKey) => {
    setSelectedKey(vaultKey);
    setEditDialogOpen(true);
  };

  const handleDelete = (vaultKey: VaultKey) => {
    setKeyToDelete(vaultKey);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (keyToDelete) {
      await deleteVaultKey(keyToDelete.id);
    }
  };

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex items-center gap-4 mb-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => router.push("/vault")}
          className="h-8 w-8"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <ModuleHeader
          title={lockerName}
          description="Manage your API keys and credentials securely in this vault locker."
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="flex-1 bg-white dark:bg-card rounded-xl shadow-sm border border-border/40 p-6 flex flex-col h-full"
      >
        <div className="flex items-center justify-between mb-6 space-x-4">
          <SearchBar onSearch={setSearchQuery} />
          <VaultKeyCreateDialog
            control={control}
            Controller={Controller}
            handleSubmit={handleSubmit}
            onSubmit={createVaultKey}
            isCreating={isCreating}
            errors={errors}
            lockerId={lockerId}
          />
        </div>

        <div className="flex-1 overflow-auto">
          <VaultKeyTable
            vaultKeys={filteredKeys}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isLoading={isLoading}
          />
        </div>
      </motion.div>

      {/* Edit Dialog */}
      <VaultKeyEditDialog
        vaultKey={selectedKey}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        control={control}
        Controller={Controller}
        handleSubmit={handleSubmit}
        onSubmit={updateVaultKey}
        isUpdating={isUpdating}
        errors={errors}
        setValue={setValue}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDeleteDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={confirmDelete}
        title="Delete Vault Key"
        itemName={keyToDelete?.name || ""}
        itemType="vault key"
        description="This will permanently delete this API key. This action cannot be undone."
        isDeleting={isDeleting}
      />
    </div>
  );
}