"use client";

import React, { useState, useEffect } from "react";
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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus } from "lucide-react";
import { Controller } from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import { AdvancedSettingsField, VaultKeySelector } from "@/components/common";
import type { ModelType } from "@/types/model.types";
import {
  LLM_PROVIDERS,
  STT_PROVIDERS,
  TTS_PROVIDERS,
  getModelsForProvider,
} from "@/constants/model.constants";
import { getParametersForModelType } from "@/constants/model-parameters.constants";

interface ModelCreateDialogProps {
  modelType: ModelType;
  control: any;
  Controller: typeof Controller;
  handleSubmit: any;
  onSubmit: (data: any) => Promise<void>;
  isCreating: boolean;
  errors: any;
  setValue: any;
}

export function ModelCreateDialog({
  modelType,
  control,
  Controller: FormController,
  handleSubmit,
  onSubmit,
  isCreating,
  errors,
  setValue,
}: ModelCreateDialogProps) {
  const [open, setOpen] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<string>("");
  const [availableModels, setAvailableModels] = useState<Array<{ value: string; label: string }>>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [selectedLockerId, setSelectedLockerId] = useState<string | null>(null);
  const [selectedKeyId, setSelectedKeyId] = useState<string | null>(null);

  const modelParameters = getParametersForModelType(modelType);

  const getProviders = () => {
    switch (modelType) {
      case "llm":
        return LLM_PROVIDERS;
      case "stt":
        return STT_PROVIDERS;
      case "tts":
        return TTS_PROVIDERS;
    }
  };

  const handleProviderChange = (provider: string) => {
    setSelectedProvider(provider);
    setValue("provider", provider);
    setValue("modelName", "");
    const models = getModelsForProvider(provider);
    setAvailableModels(models);
  };

  const handleFormSubmit = async (data: any) => {
    try {
      const configuration: Record<string, any> = {};
      
      if (data.apiUrl) {
        configuration.api_url = data.apiUrl;
      }
      
      if (showAdvanced) {
        modelParameters.forEach((param) => {
          const value = data[param.name];
          if (value !== undefined && value !== "") {
            const configKey = param.name.replace(/([A-Z])/g, '_$1').toLowerCase();
            configuration[configKey] = param.type === 'number' ? parseFloat(value) : value;
          }
        });
      }

      await onSubmit({
        provider: data.provider,
        modelName: data.modelName,
        modelType,
        vaultKeyId: selectedKeyId,
        configuration,
      });
      
      setOpen(false);
      setSelectedProvider("");
      setAvailableModels([]);
      setShowAdvanced(false);
      setSelectedLockerId(null);
      setSelectedKeyId(null);
    } catch (error) {
      console.error("Failed to create model:", error);
    }
  };

  useEffect(() => {
    if (!open) {
      setSelectedProvider("");
      setAvailableModels([]);
      setShowAdvanced(false);
      setSelectedLockerId(null);
      setSelectedKeyId(null);
    }
  }, [open]);

  const getTitle = () => {
    switch (modelType) {
      case "llm":
        return "Add LLM Model";
      case "stt":
        return "Add STT Model";
      case "tts":
        return "Add TTS Model";
    }
  };

  const isCustomProvider = selectedProvider === "custom";

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Model
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{getTitle()}</DialogTitle>
          <DialogDescription>
            Configure a new {modelType.toUpperCase()} model provider and its settings.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          {/* Provider and Model Name in Single Row */}
          <div className="grid grid-cols-2 gap-4">
            {/* Provider Selection */}
            <div className="space-y-2">
              <Label htmlFor="provider">Provider *</Label>
              <FormController
                name="provider"
                control={control}
                rules={{ required: "Provider is required" }}
                render={({ field }: any) => (
                  <Select
                    value={field.value}
                    onValueChange={(value) => {
                      field.onChange(value);
                      handleProviderChange(value);
                    }}
                    disabled={isCreating}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select provider" />
                    </SelectTrigger>
                    <SelectContent>
                      {getProviders().map((provider) => (
                        <SelectItem key={provider.value} value={provider.value}>
                          {provider.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.provider && (
                <p className="text-sm text-destructive">{errors.provider.message}</p>
              )}
            </div>

            {/* Model Name Selection */}
            <div className="space-y-2">
              <Label htmlFor="modelName">Model *</Label>
              <FormController
                name="modelName"
                control={control}
                rules={{ required: "Model is required" }}
                render={({ field }: any) => (
                  <>
                    {availableModels.length > 0 ? (
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                        disabled={isCreating || !selectedProvider}
                      >
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Select model" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableModels.map((model) => (
                            <SelectItem key={model.value} value={model.value}>
                              {model.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <Input
                        {...field}
                        placeholder="Enter model name"
                        disabled={isCreating || !selectedProvider}
                      />
                    )}
                  </>
                )}
              />
              {errors.modelName && (
                <p className="text-sm text-destructive">{errors.modelName.message}</p>
              )}
            </div>
          </div>

          {/* API URL (only for custom provider) */}
          {isCustomProvider && (
            <div className="space-y-2">
              <Label htmlFor="apiUrl">API URL *</Label>
              <FormController
                name="apiUrl"
                control={control}
                rules={{ 
                  required: isCustomProvider ? "API URL is required for custom provider" : false 
                }}
                render={({ field }: any) => (
                  <Input
                    {...field}
                    placeholder="https://api.example.com/v1"
                    disabled={isCreating}
                  />
                )}
              />
              <p className="text-xs text-muted-foreground">
                Enter the base URL for your custom model deployment
              </p>
              {errors.apiUrl && (
                <p className="text-sm text-destructive">{errors.apiUrl.message}</p>
              )}
            </div>
          )}

          {/* Vault Key Selector */}
          <VaultKeySelector
            selectedLockerId={selectedLockerId}
            selectedKeyId={selectedKeyId}
            onLockerChange={setSelectedLockerId}
            onKeyChange={setSelectedKeyId}
            disabled={isCreating}
          />

          {/* Advanced Settings Toggle */}
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="space-y-0.5">
              <Label htmlFor="advanced-settings">Advanced Settings</Label>
              <p className="text-xs text-muted-foreground">
                Configure model parameters like temperature, max tokens, etc.
              </p>
            </div>
            <Switch
              id="advanced-settings"
              checked={showAdvanced}
              onCheckedChange={setShowAdvanced}
              disabled={isCreating}
            />
          </div>

          {/* Advanced Settings Fields */}
          {showAdvanced && (
            <div className="space-y-4 pt-2 border-t">
              <p className="text-sm font-medium">Model Parameters</p>
              
              <div className="grid grid-cols-2 gap-4">
                {modelParameters.map((parameter) => (
                  <AdvancedSettingsField
                    key={parameter.name}
                    parameter={parameter}
                    control={control}
                    Controller={FormController}
                    disabled={isCreating}
                  />
                ))}
              </div>
            </div>
          )}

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
              {isCreating ? "Creating..." : "Create Model"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
