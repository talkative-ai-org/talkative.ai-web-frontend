"use client";

import React, { useEffect } from "react";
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
import type { VaultLocker } from "@/types/vault-locker.types";

export interface VaultLockerEditDialogProps {
  vaultLocker: VaultLocker | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  control: any;
  Controller: any;
  handleSubmit: any;
  onSubmit: (data: { name: string; description: string }) => Promise<void>;
  isUpdating: boolean;
  errors: any;
}

export function VaultLockerEditDialog({
  vaultLocker,
  open,
  onOpenChange,
  control,
  Controller,
  handleSubmit,
  onSubmit,
  isUpdating,
  errors,
}: VaultLockerEditDialogProps) {
  const handleFormSubmit = async (data: { name: string; description: string }) => {
    try {
      await onSubmit(data);
      onOpenChange(false);
    } catch (error) {
      // Error handled by hook
    }
  };

  if (!vaultLocker) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <DialogHeader>
            <DialogTitle>Edit Vault Locker</DialogTitle>
            <DialogDescription>
              Update the vault locker details below.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">
                Name <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="name"
                control={control}
                rules={{
                  required: "Name is required",
                  minLength: {
                    value: 3,
                    message: "Name must be at least 3 characters",
                  },
                  maxLength: {
                    value: 100,
                    message: "Name must not exceed 100 characters",
                  },
                }}
                render={({ field }: any) => (
                  <Input
                    {...field}
                    id="edit-name"
                    placeholder="e.g., Production Keys"
                    autoFocus
                  />
                )}
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-description">Description</Label>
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
                    id="edit-description"
                    placeholder="Describe this vault locker..."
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
