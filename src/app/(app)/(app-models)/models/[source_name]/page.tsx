"use client";

import { useParams } from "next/navigation";
import { AppModelsContainer } from "@/components/app-models";
import type { ModelType } from "@/types/model.types";

export default function ModelsPage() {
  const params = useParams();
  const sourceType = params.source_name as ModelType;

  // Validate source type
  if (!['llm', 'stt', 'tts'].includes(sourceType)) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-lg text-muted-foreground">Invalid model type</p>
      </div>
    );
  }

  return <AppModelsContainer sourceType={sourceType} />;
}
