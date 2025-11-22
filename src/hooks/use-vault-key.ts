"use client";

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { vaultKeyService } from "@/lib/api/vault-key.service";
import type {
    VaultKey,
    CreateVaultKeyRequest,
    UpdateVaultKeyRequest,
    ListVaultKeysParams,
} from "@/types/vault-key.types";
import type { ApiClientError } from "@/lib/api/api-client";

interface UseVaultKeyOptions {
    lockerId?: string;
    listParams?: ListVaultKeysParams;
    onListSuccess?: (data: VaultKey[]) => void;
    onCreateSuccess?: (data: VaultKey) => void;
    onUpdateSuccess?: (data: VaultKey) => void;
    onDeleteSuccess?: () => void;
    onError?: (error: ApiClientError) => void;
}

export function useVaultKey(options: UseVaultKeyOptions = {}) {
    const {
        lockerId,
        listParams,
        onListSuccess,
        onCreateSuccess,
        onUpdateSuccess,
        onDeleteSuccess,
        onError,
    } = options;

    const queryClient = useQueryClient();

    const {
        control,
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: { errors, isSubmitting, isDirty, isValid },
    } = useForm<CreateVaultKeyRequest>({
        mode: "all",
        defaultValues: {
            name: "",
            description: "",
            lockerId: lockerId || "",
            apiKey: "",
        },
    });

    const {
        data: vaultKeys = [],
        isLoading,
        isError,
        error,
        refetch,
    } = useQuery({
        queryKey: ["vaultKeys", lockerId, listParams],
        queryFn: () => vaultKeyService.listVaultKeys({ ...listParams, lockerId }),
        enabled: !!lockerId,
    });

    useEffect(() => {
        if (vaultKeys && vaultKeys.length >= 0) {
            onListSuccess?.(vaultKeys);
        }
    }, [vaultKeys, onListSuccess]);

    useEffect(() => {
        if (error) {
            console.error("Failed to fetch vault keys:", error);
            onError?.(error as ApiClientError);
        }
    }, [error, onError]);

    const createMutation = useMutation({
        mutationFn: (data: CreateVaultKeyRequest) =>
            vaultKeyService.createVaultKey(data),
        onSuccess: (newVaultKey) => {
            queryClient.invalidateQueries({ queryKey: ["vaultKeys"] });
            reset();
            onCreateSuccess?.(newVaultKey);
        },
        onError: (err: ApiClientError) => {
            console.error("Failed to create vault key:", err);
            onError?.(err);
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateVaultKeyRequest }) =>
            vaultKeyService.updateVaultKey(id, data),
        onSuccess: (updatedVaultKey) => {
            queryClient.invalidateQueries({ queryKey: ["vaultKeys"] });
            reset();
            onUpdateSuccess?.(updatedVaultKey);
        },
        onError: (err: ApiClientError) => {
            console.error("Failed to update vault key:", err);
            onError?.(err);
        },
    });

    const deleteMutation = useMutation({
        mutationFn: (id: string) => vaultKeyService.deleteVaultKey(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["vaultKeys"] });
            onDeleteSuccess?.();
        },
        onError: (err: ApiClientError) => {
            console.error("Failed to delete vault key:", err);
            onError?.(err);
        },
    });

    const createVaultKey = (data: CreateVaultKeyRequest) => {
        return createMutation.mutateAsync(data);
    };

    const updateVaultKey = (id: string, data: UpdateVaultKeyRequest) => {
        return updateMutation.mutateAsync({ id, data });
    };

    const deleteVaultKey = (id: string) => {
        return deleteMutation.mutateAsync(id);
    };

    return {
        vaultKeys,
        isLoading,
        isError,
        error,
        refetch,
        control,
        Controller,
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: { errors, isSubmitting, isDirty, isValid },
        createVaultKey,
        updateVaultKey,
        deleteVaultKey,
        isCreating: createMutation.isPending,
        isUpdating: updateMutation.isPending,
        isDeleting: deleteMutation.isPending,
        createError: createMutation.error,
        updateError: updateMutation.error,
        deleteError: deleteMutation.error,
    };
}
