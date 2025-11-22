"use client";

import React, { useState, useEffect } from "react";
import { AlertTriangle } from "lucide-react";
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
import { Label } from "@/components/ui/label";

export interface ConfirmDeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void | Promise<void>;
  title: string;
  itemName: string;
  itemType: string;
  description?: string;
  isDeleting?: boolean;
}

export function ConfirmDeleteDialog({
  open,
  onOpenChange,
  onConfirm,
  title,
  itemName,
  itemType,
  description,
  isDeleting = false,
}: ConfirmDeleteDialogProps) {
  const [confirmText, setConfirmText] = useState("");
  const [error, setError] = useState("");

  // Reset state when dialog closes
  useEffect(() => {
    if (!open) {
      setConfirmText("");
      setError("");
    }
  }, [open]);

  const handleConfirm = async () => {
    if (confirmText.trim() !== itemName.trim()) {
      setError(`Please type "${itemName}" exactly to confirm deletion`);
      return;
    }

    setError("");
    await onConfirm();
    setConfirmText("");
    onOpenChange(false); // Close dialog after successful deletion
  };

  const handleCancel = () => {
    setConfirmText("");
    setError("");
    onOpenChange(false);
  };

  const isValid = confirmText.trim() === itemName.trim();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10">
              <AlertTriangle className="h-5 w-5 text-destructive" />
            </div>
            <div>
              <DialogTitle>{title}</DialogTitle>
              <DialogDescription className="mt-1">
                {description ||
                  `This action cannot be undone. This will permanently delete the ${itemType}.`}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="rounded-lg bg-muted p-4">
            <p className="text-sm text-muted-foreground">
              To confirm deletion, please type{" "}
              <span className="font-semibold text-foreground">{itemName}</span>{" "}
              below:
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm-text">Confirm {itemType} name</Label>
            <Input
              id="confirm-text"
              value={confirmText}
              onChange={(e) => {
                setConfirmText(e.target.value);
                setError("");
              }}
              placeholder={`Type "${itemName}" to confirm`}
              autoFocus
              disabled={isDeleting}
            />
            {error && <p className="text-sm text-destructive">{error}</p>}
            {/* Debug info - remove after testing */}
            <p className="text-xs text-muted-foreground">
              Match: {isValid ? "✓ Yes" : "✗ No"} | Typed: "{confirmText}" | Expected: "{itemName}"
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            disabled={isDeleting}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={handleConfirm}
            disabled={!isValid || isDeleting}
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
