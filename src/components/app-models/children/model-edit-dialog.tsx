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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Controller } from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import { AdvancedSettingsField, VaultKeySelector } from "@/components/common";
import type { Model } from "@/types/model.types";
import {
  LLM_PROVIDERS,
  STT_PROVIDERS,
  TTS_PROVIDERS,
  getModelsForProvider,
} from "@/constants/model.constants";
import { getParametersForModelType } from "@/constants/model-parameters.constants";

interface ModelEditDialogProps {
  model: Model | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  control: any;
  Controller: typeof Controller;
  handleSubmit: any;
  onSubmit: (id: string, data: any) => Promise<void>;
  isUpdating: boolean;
  errors: any;
  setValue: any;
}

export function ModelEditDialog({
  model,
  open,
  onOpenChange,
  control,
  Controller: FormController,
  handleSubmit,
  onSubmit,
  isUpdating,
  errors,
  setValue,
}: ModelEditDialogProps) {
  const [selectedProvider, setSelectedProvider] = useState<string>("");
  const [availableModels, setAvailableModels] = useState<Array<{ value: string; label: string }>>([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [selectedLockerId, setSelectedLockerId] = useState<string | null>(null);
  const [selectedKeyId, setSelectedKeyId] = useState<string | null>(null);

  const modelParameters = model ? getParametersForModelType(model.modelType) : [];

  const getProviders = () => {
    if (!model) return [];
    switch (model.modelType) {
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
    if (!model) return;
    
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

      const updateData: any = {};
      
      if (data.provider !== model.provider) {
        updateData.provider = data.provider;
      }
      if (data.modelName !== model.modelName) {
        updateData.modelName = data.modelName;
      }
      if (selectedKeyId !== model.vaultKeyId) {
        updateData.vaultKeyId = selectedKeyId;
      }
      if (Object.keys(configuration).length > 0) {
        updateData.configuration = configuration;
      }
      
      await onSubmit(model.id, updateData);
    } catch (error) {
      console.error("Failed to update model:", error);
    }
  };

  useEffect(() => {
    if (model && open) {
      setValue("provider", model.provider);
      setValue("modelName", model.modelName);
      setSelectedProvider(model.provider);
      setSelectedKeyId(model.vaultKeyId);
      
      const models = getModelsForProvider(model.provider);
      setAvailableModels(models);
      
      // Pre-fill configuration fields
      const config = model.configuration || {};
      if (config.api_url) {
        setValue("apiUrl", config.api_url);
      }
      
      // Pre-fill advanced settings
      let hasAdvancedSettings = false;
      modelParameters.forEach((param) => {
        const configKey = param.name.replace(/([A-Z])/g, '_$1').toLowerCase();
        if (config[configKey] !== undefined) {
          setValue(param.name, config[configKey]);
          hasAdvancedSettings = true;
        }
      });
      
      setShowAdvanced(hasAdvancedSettings);
    }
  }, [model, open, setValue, modelParameters]);

  if (!model) return null;

  const isCustomProvider = selectedProvider === "custom";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Model</DialogTitle>
          <DialogDescription>
            Update the configuration for this {model.modelType.toUpperCase()} model.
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
                    disabled={isUpdating}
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
                        disabled={isUpdating}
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
                        disabled={isUpdating}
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
                    disabled={isUpdating}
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
            disabled={isUpdating}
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
              disabled={isUpdating}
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
                    disabled={isUpdating}
                  />
                ))}
              </div>
            </div>
          )}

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
              {isUpdating ? "Updating..." : "Update Model"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
