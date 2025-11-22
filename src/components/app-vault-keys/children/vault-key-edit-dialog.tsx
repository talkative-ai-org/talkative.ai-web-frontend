"use client";

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import type { VaultKey } from "@/types/vault-key.types";

export interface VaultKeyEditDialogProps {
  vaultKey: VaultKey | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  control: any;
  Controller: any;
  handleSubmit: any;
  onSubmit: (id: string, data: { name: string; description: string; apiKey?: string }) => Promise<void>;
  isUpdating: boolean;
  errors: any;
  setValue: any;
}

export function VaultKeyEditDialog({
  vaultKey,
  open,
  onOpenChange,
  control,
  Controller,
  handleSubmit,
  onSubmit,
  isUpdating,
  errors,
  setValue,
}: VaultKeyEditDialogProps) {
  // Set form values when dialog opens with a vault key
  useEffect(() => {
    if (open && vaultKey) {
      setValue("name", vaultKey.name);
      setValue("description", vaultKey.description || "");
      setValue("apiKey", ""); // Don't pre-fill API key for security
    }
  }, [open, vaultKey, setValue]);

  const handleFormSubmit = async (data: { name: string; description: string; apiKey?: string }) => {
    if (!vaultKey) return;
    
    try {
      // Only include apiKey if it was provided
      const updateData: any = {
        name: data.name,
        description: data.description,
      };
      
      if (data.apiKey && data.apiKey.trim()) {
        updateData.apiKey = data.apiKey;
      }
      
      await onSubmit(vaultKey.id, updateData);
      onOpenChange(false);
    } catch (error) {
      // Error handled by hook
    }
  };

  if (!vaultKey) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <DialogHeader>
            <DialogTitle>Edit Vault Key</DialogTitle>
            <DialogDescription>
              Update the vault key details. Leave API key blank to keep the existing key.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-key-name">
                Key Name <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="name"
                control={control}
                rules={{
                  required: "Key name is required",
                  minLength: {
                    value: 3,
                    message: "Key name must be at least 3 characters",
                  },
                  maxLength: {
                    value: 100,
                    message: "Key name must not exceed 100 characters",
                  },
                }}
                render={({ field }: any) => (
                  <Input
                    {...field}
                    id="edit-key-name"
                    placeholder="e.g., OpenAI Production Key"
                    autoFocus
                  />
                )}
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-key-description">Description</Label>
              <Controller
                name="description"
                control={control}
                rules={{
                  maxLength: {
                    value: 500,
                    message: "Description must not exceed 500 characters",
                  },
                }}
                render={({ field }: any) => (
                  <Textarea
                    {...field}
                    id="edit-key-description"
                    placeholder="Describe the purpose of this API key..."
                    rows={3}
                    className="resize-none"
                  />
                )}
              />
              {errors.description && (
                <p className="text-sm text-destructive">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-key-apiKey">
                API Key <span className="text-muted-foreground">(optional)</span>
              </Label>
              <Controller
                name="apiKey"
                control={control}
                rules={{
                  minLength: {
                    value: 10,
                    message: "API key must be at least 10 characters",
                  },
                }}
                render={({ field }: any) => (
                  <Input
                    {...field}
                    id="edit-key-apiKey"
                    type="password"
                    placeholder="Leave blank to keep existing key"
                  />
                )}
              />
              {errors.apiKey && (
                <p className="text-sm text-destructive">{errors.apiKey.message}</p>
              )}
              <p className="text-xs text-muted-foreground">
                Only provide a new API key if you want to update it
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isUpdating}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isUpdating}>
              {isUpdating ? "Saving..." : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
