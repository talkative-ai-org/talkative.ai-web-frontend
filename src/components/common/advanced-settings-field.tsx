"use client";

import React from "react";
import { Controller } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { HelpCircle } from "lucide-react";
import type { ModelParameter } from "@/constants/model-parameters.constants";

interface AdvancedSettingsFieldProps {
  parameter: ModelParameter;
  control: any;
  Controller: typeof Controller;
  disabled?: boolean;
}

export function AdvancedSettingsField({
  parameter,
  control,
  Controller: FormController,
  disabled = false,
}: AdvancedSettingsFieldProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Label htmlFor={parameter.name}>{parameter.label}</Label>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <HelpCircle className="h-4 w-4 text-muted-foreground cursor-help" />
            </TooltipTrigger>
            <TooltipContent className="max-w-xs">
              <p className="text-sm">{parameter.description}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      
      <FormController
        name={parameter.name}
        control={control}
        render={({ field }: any) => (
          <Input
            {...field}
            type={parameter.type}
            step={parameter.step}
            min={parameter.min}
            max={parameter.max}
            placeholder={parameter.placeholder}
            disabled={disabled}
          />
        )}
      />
      
      <p className="text-xs text-muted-foreground">
        {parameter.helperText}
      </p>
    </div>
  );
}
