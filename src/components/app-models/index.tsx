"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Pencil, Trash2 } from "lucide-react";
import { ModuleHeader, ConfirmDeleteDialog } from "@/components/common";
import { ModelCreateDialog, ModelEditDialog } from "./children";
import { useModel } from "@/hooks/use-model";
import type { Model, ModelType } from "@/types/model.types";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface AppModelsContainerProps {
  sourceType: ModelType;
}

export function AppModelsContainer({ sourceType }: AppModelsContainerProps) {
  const [selectedModel, setSelectedModel] = useState<Model | null>(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [modelToDelete, setModelToDelete] = useState<Model | null>(null);

  const {
    models,
    isLoading,
    control,
    Controller,
    handleSubmit,
    setValue,
    reset,
    createModel,
    updateModel,
    deleteModel,
    isCreating,
    isUpdating,
    isDeleting,
    formState: { errors },
  } = useModel({
    modelType: sourceType,
    onCreateSuccess: (newModel) => {
      toast.success("Model created successfully", {
        description: `"${newModel.modelName}" has been added.`,
      });
      reset();
    },
    onUpdateSuccess: (updatedModel) => {
      toast.success("Model updated successfully", {
        description: `"${updatedModel.modelName}" has been updated.`,
      });
      setEditDialogOpen(false);
      setSelectedModel(null);
    },
    onDeleteSuccess: () => {
      toast.success("Model deleted successfully");
      setDeleteDialogOpen(false);
      setModelToDelete(null);
    },
    onError: (error) => {
      toast.error("Operation failed", {
        description: error.message,
      });
    },
  });

  const getTitle = () => {
    switch (sourceType) {
      case "llm":
        return "LLM Models";
      case "stt":
        return "STT Models";
      case "tts":
        return "TTS Models";
    }
  };

  const getDescription = () => {
    switch (sourceType) {
      case "llm":
        return "Configure and manage Large Language Model providers and their API credentials.";
      case "stt":
        return "Configure and manage Speech-to-Text model providers and their API credentials.";
      case "tts":
        return "Configure and manage Text-to-Speech model providers and their API credentials.";
    }
  };

  const handleEdit = (model: Model) => {
    setSelectedModel(model);
    setEditDialogOpen(true);
  };

  const handleDelete = (model: Model) => {
    setModelToDelete(model);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (modelToDelete) {
      await deleteModel(modelToDelete.id);
    }
  };

  const [searchQuery, setSearchQuery] = useState("");

  const filteredModels = models.filter((model) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      model.modelName.toLowerCase().includes(searchLower) ||
      model.provider.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="w-full h-full flex flex-col">
      <ModuleHeader title={getTitle()} description={getDescription()} />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="flex-1 bg-white dark:bg-card rounded-xl shadow-sm border border-border/40 p-6 flex flex-col h-full"
      >
        <div className="flex items-center gap-4 mb-6">
          <Input
            placeholder="Search models..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1"
          />
          <ModelCreateDialog
            modelType={sourceType}
            control={control}
            Controller={Controller}
            handleSubmit={handleSubmit}
            onSubmit={createModel}
            isCreating={isCreating}
            errors={errors}
            setValue={setValue}
          />
        </div>

        <div className="flex-1 overflow-auto">
          {isLoading ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-muted-foreground">Loading models...</p>
            </div>
          ) : filteredModels.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <p className="text-lg font-medium text-muted-foreground">
                {searchQuery ? "No models found" : "No models configured"}
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                {searchQuery
                  ? "Try adjusting your search query"
                  : `Create your first ${sourceType.toUpperCase()} model to get started`}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredModels.map((model) => (
                <Card key={model.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-base">{model.modelName}</CardTitle>
                        <CardDescription className="text-sm mt-1">
                          {model.provider}
                        </CardDescription>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleEdit(model)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive"
                          onClick={() => handleDelete(model)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="text-xs text-muted-foreground">
                      <p>v{model.version}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </motion.div>

      {/* Edit Dialog */}
      <ModelEditDialog
        model={selectedModel}
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        control={control}
        Controller={Controller}
        handleSubmit={handleSubmit}
        onSubmit={updateModel}
        isUpdating={isUpdating}
        errors={errors}
        setValue={setValue}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDeleteDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={confirmDelete}
        title="Delete Model"
        itemName={modelToDelete?.modelName || ""}
        itemType="model"
        description="This will permanently delete this model configuration. This action cannot be undone."
        isDeleting={isDeleting}
      />
    </div>
  );
}
