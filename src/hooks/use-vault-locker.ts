"use client";

import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { vaultLockerService } from "@/lib/api/vault-locker.service";
import type {
    VaultLocker,
    VaultLockerWithCount,
    CreateVaultLockerRequest,
    UpdateVaultLockerRequest,
    ListVaultLockersParams,
} from "@/types/vault-locker.types";
import type { ApiClientError } from "@/lib/api/api-client";

interface UseVaultLockerOptions {
    listParams?: ListVaultLockersParams;
    onListSuccess?: (data: VaultLocker[] | VaultLockerWithCount[]) => void;
    onCreateSuccess?: (data: VaultLocker) => void;
    onUpdateSuccess?: (data: VaultLocker) => void;
    onDeleteSuccess?: () => void;
    onError?: (error: ApiClientError) => void;
}

export function useVaultLocker(options: UseVaultLockerOptions = {}) {
    const {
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
    } = useForm<CreateVaultLockerRequest>({
        mode: "all",
        defaultValues: {
            name: "",
            description: "",
        },
    });

    const {
        data: vaultLockers = [],
        isLoading,
        isError,
        error,
        refetch,
    } = useQuery({
        queryKey: ["vaultLockers", listParams],
        queryFn: () => vaultLockerService.listVaultLockers(listParams),
    });

    useEffect(() => {
        if (vaultLockers && vaultLockers.length >= 0) {
            onListSuccess?.(vaultLockers);
        }
    }, [vaultLockers, onListSuccess]);

    useEffect(() => {
        if (error) {
            console.error("Failed to fetch vault lockers:", error);
            onError?.(error as ApiClientError);
        }
    }, [error, onError]);

    const createMutation = useMutation({
        mutationFn: (data: CreateVaultLockerRequest) =>
            vaultLockerService.createVaultLocker(data),
        onSuccess: (newVaultLocker) => {
            queryClient.invalidateQueries({ queryKey: ["vaultLockers"] });
            reset();
            onCreateSuccess?.(newVaultLocker);
        },
        onError: (err: ApiClientError) => {
            console.error("Failed to create vault locker:", err);
            onError?.(err);
        },
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateVaultLockerRequest }) =>
            vaultLockerService.updateVaultLocker(id, data),
        onSuccess: (updatedVaultLocker) => {
            queryClient.invalidateQueries({ queryKey: ["vaultLockers"] });
            reset();
            onUpdateSuccess?.(updatedVaultLocker);
        },
        onError: (err: ApiClientError) => {
            console.error("Failed to update vault locker:", err);
            onError?.(err);
        },
    });

    const deleteMutation = useMutation({
        mutationFn: ({ id, force }: { id: string; force?: boolean }) =>
            vaultLockerService.deleteVaultLocker(id, { force }),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["vaultLockers"] });
            onDeleteSuccess?.();
        },
        onError: (err: ApiClientError) => {
            console.error("Failed to delete vault locker:", err);
            onError?.(err);
        },
    });

    const createVaultLocker = (data: CreateVaultLockerRequest) => {
        return createMutation.mutateAsync(data);
    };

    const updateVaultLocker = (id: string, data: UpdateVaultLockerRequest) => {
        return updateMutation.mutateAsync({ id, data });
    };

    const deleteVaultLocker = (id: string, force?: boolean) => {
        return deleteMutation.mutateAsync({ id, force });
    };

    return {
        vaultLockers,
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
        createVaultLocker,
        updateVaultLocker,
        deleteVaultLocker,
        isCreating: createMutation.isPending,
        isUpdating: updateMutation.isPending,
        isDeleting: deleteMutation.isPending,
        createError: createMutation.error,
        updateError: updateMutation.error,
        deleteError: deleteMutation.error,
    };
}
