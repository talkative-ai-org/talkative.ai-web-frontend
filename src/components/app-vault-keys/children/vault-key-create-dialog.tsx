"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export interface VaultKeyCreateDialogProps {
  control: any;
  Controller: any;
  handleSubmit: any;
  onSubmit: (data: { name: string; description: string; apiKey: string; lockerId: string }) => Promise<void>;
  isCreating: boolean;
  errors: any;
  lockerId: string;
  className?: string;
}

export function VaultKeyCreateDialog({
  control,
  Controller,
  handleSubmit,
  onSubmit,
  isCreating,
  errors,
  lockerId,
  className,
}: VaultKeyCreateDialogProps) {
  const [open, setOpen] = useState(false);

  const handleFormSubmit = async (data: { name: string; description: string; apiKey: string }) => {
    try {
      await onSubmit({ ...data, lockerId });
      setOpen(false);
    } catch (error) {
      // Error handled by hook
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className={className}>
          <Plus className="h-4 w-4 mr-2" />
          Add Key
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <DialogHeader>
            <DialogTitle>Add New Vault Key</DialogTitle>
            <DialogDescription>
              Add a new API key to this vault locker. The key will be encrypted and stored securely.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">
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
                render={({ field }) => (
                  <Input
                    {...field}
                    id="name"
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
              <Label htmlFor="description">Description</Label>
              <Controller
                name="description"
                control={control}
                rules={{
                  maxLength: {
                    value: 500,
                    message: "Description must not exceed 500 characters",
                  },
                }}
                render={({ field }) => (
                  <Textarea
                    {...field}
                    id="description"
                    placeholder="Describe the purpose of this API key..."
                    rows={3}
                    className="resize-none"
                  />
                )}
              />
              {errors.description && (
                <p className="text-sm text-destructive">{errors.description.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="apiKey">
                API Key <span className="text-destructive">*</span>
              </Label>
              <Controller
                name="apiKey"
                control={control}
                rules={{
                  required: "API key is required",
                  minLength: {
                    value: 10,
                    message: "API key must be at least 10 characters",
                  },
                }}
                render={({ field }) => (
                  <Input
                    {...field}
                    id="apiKey"
                    type="password"
                    placeholder="Enter your API key"
                  />
                )}
              />
              {errors.apiKey && (
                <p className="text-sm text-destructive">{errors.apiKey.message}</p>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isCreating}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isCreating}>
              {isCreating ? "Adding..." : "Add Key"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
