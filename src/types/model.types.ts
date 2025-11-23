/**
 * Model Type Definitions
 * 
 * TypeScript types and interfaces for model configuration management.
 */

/**
 * Model Type Union
 */
export type ModelType = 'llm' | 'stt' | 'tts';

/**
 * LLM Provider Union
 */
export type LLMProvider =
    | 'openai'
    | 'anthropic'
    | 'google'
    | 'mistral'
    | 'cohere'
    | 'groq'
    | 'together_ai'
    | 'custom';

/**
 * STT Provider Union
 */
export type STTProvider =
    | 'openai_whisper'
    | 'google_speech'
    | 'azure_speech'
    | 'assembly_ai'
    | 'deepgram'
    | 'custom';

/**
 * TTS Provider Union
 */
export type TTSProvider =
    | 'openai_tts'
    | 'elevenlabs'
    | 'google_tts'
    | 'azure_tts'
    | 'play_ht'
    | 'custom';

/**
 * Model Configuration Interface
 */
export interface Model {
    id: string;
    provider: string;
    modelName: string;
    modelType: ModelType;
    vaultKeyId: string | null;
    configuration: Record<string, any>;
    version: number;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Create Model Request
 */
export interface CreateModelRequest {
    provider: string;
    modelName: string;
    modelType: ModelType;
    vaultKeyId?: string;
    configuration: Record<string, any>;
}

/**
 * Update Model Request
 */
export interface UpdateModelRequest {
    provider?: string;
    modelName?: string;
    vaultKeyId?: string | null;
    configuration?: Record<string, any>;
}

/**
 * List Models Parameters
 */
export interface ListModelsParams {
    modelType?: ModelType;
    provider?: string;
    search?: string;
    limit?: number;
    offset?: number;
}
