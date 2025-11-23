/**
 * useModel Hook
 * 
 * Custom hook for model configuration management with React Query and react-hook-form.
 */

import { useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { modelService } from "@/lib/api";
import type { Model, CreateModelRequest, UpdateModelRequest, ModelType } from "@/types/model.types";
import { ApiClientError } from "@/lib/api";

interface UseModelOptions {
    modelType?: ModelType;
    onCreateSuccess?: (model: Model) => void;
    onUpdateSuccess?: (model: Model) => void;
    onDeleteSuccess?: () => void;
    onError?: (error: ApiClientError) => void;
}

export function useModel(options: UseModelOptions = {}) {
    const { modelType, onCreateSuccess, onUpdateSuccess, onDeleteSuccess, onError } = options;
    const queryClient = useQueryClient();

    // Form management
    const {
        control,
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors },
    } = useForm<CreateModelRequest>({
        defaultValues: {
            provider: "",
            modelName: "",
            modelType: modelType || "llm",
            vaultKeyId: undefined,
            configuration: {},
        },
    });

    // Fetch models query
    const {
        data: models = [],
        isLoading,
        isError,
        error,
        refetch,
    } = useQuery<Model[], ApiClientError>({
        queryKey: modelType ? ["models", modelType] : ["models"],
        queryFn: () =>
            modelType
                ? modelService.getModelsByType(modelType)
                : modelService.listModels(),
    });

    // Handle success/error callbacks with useEffect
    useEffect(() => {
        if (isError && error) {
            onError?.(error);
        }
    }, [isError, error, onError]);

    // Create mutation
    const createMutation = useMutation({
        mutationFn: (data: CreateModelRequest) => modelService.createModel(data),
        onSuccess: (newModel) => {
            queryClient.invalidateQueries({ queryKey: ["models"] });
            onCreateSuccess?.(newModel);
            reset();
        },
        onError: (err: ApiClientError) => {
            console.error("Failed to create model:", err);
            onError?.(err);
        },
    });

    // Update mutation
    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateModelRequest }) =>
            modelService.updateModel(id, data),
        onSuccess: (updatedModel) => {
            queryClient.invalidateQueries({ queryKey: ["models"] });
            onUpdateSuccess?.(updatedModel);
        },
        onError: (err: ApiClientError) => {
            console.error("Failed to update model:", err);
            onError?.(err);
        },
    });

    // Delete mutation
    const deleteMutation = useMutation({
        mutationFn: (id: string) => modelService.deleteModel(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["models"] });
            onDeleteSuccess?.();
        },
        onError: (err: ApiClientError) => {
            console.error("Failed to delete model:", err);
            onError?.(err);
        },
    });

    const createModel = (data: CreateModelRequest) => {
        return createMutation.mutateAsync(data);
    };

    const updateModel = (id: string, data: UpdateModelRequest) => {
        return updateMutation.mutateAsync({ id, data });
    };

    const deleteModel = (id: string) => {
        return deleteMutation.mutateAsync(id);
    };

    return {
        models,
        isLoading,
        isError,
        error,
        refetch,
        control,
        Controller,
        register,
        handleSubmit,
        reset,
        setValue,
        createModel,
        updateModel,
        deleteModel,
        isCreating: createMutation.isPending,
        isUpdating: updateMutation.isPending,
        isDeleting: deleteMutation.isPending,
        formState: { errors },
    };
}
