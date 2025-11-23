/**
 * Model Constants
 * 
 * Predefined lists of providers and models for dropdowns and validation.
 */

import type { LLMProvider, STTProvider, TTSProvider } from '@/types/model.types';

/**
 * LLM Provider Options
 */
export const LLM_PROVIDERS: Array<{ value: LLMProvider; label: string }> = [
    { value: 'openai', label: 'OpenAI' },
    { value: 'anthropic', label: 'Anthropic' },
    { value: 'google', label: 'Google' },
    { value: 'mistral', label: 'Mistral AI' },
    { value: 'cohere', label: 'Cohere' },
    { value: 'groq', label: 'Groq' },
    { value: 'together_ai', label: 'Together AI' },
    { value: 'custom', label: 'Custom' },
];

/**
 * STT Provider Options
 */
export const STT_PROVIDERS: Array<{ value: STTProvider; label: string }> = [
    { value: 'openai_whisper', label: 'OpenAI Whisper' },
    { value: 'google_speech', label: 'Google Speech-to-Text' },
    { value: 'azure_speech', label: 'Azure Speech' },
    { value: 'assembly_ai', label: 'AssemblyAI' },
    { value: 'deepgram', label: 'Deepgram' },
    { value: 'custom', label: 'Custom' },
];

/**
 * TTS Provider Options
 */
export const TTS_PROVIDERS: Array<{ value: TTSProvider; label: string }> = [
    { value: 'openai_tts', label: 'OpenAI TTS' },
    { value: 'elevenlabs', label: 'ElevenLabs' },
    { value: 'google_tts', label: 'Google Text-to-Speech' },
    { value: 'azure_tts', label: 'Azure TTS' },
    { value: 'play_ht', label: 'Play.ht' },
    { value: 'custom', label: 'Custom' },
];

/**
 * OpenAI Models
 */
export const OPENAI_MODELS = [
    { value: 'gpt-4o', label: 'GPT-4o' },
    { value: 'gpt-4o-mini', label: 'GPT-4o Mini' },
    { value: 'gpt-4-turbo', label: 'GPT-4 Turbo' },
    { value: 'gpt-4', label: 'GPT-4' },
    { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
    { value: 'o1-preview', label: 'O1 Preview' },
    { value: 'o1-mini', label: 'O1 Mini' },
];

/**
 * Anthropic Models
 */
export const ANTHROPIC_MODELS = [
    { value: 'claude-3-5-sonnet-20241022', label: 'Claude 3.5 Sonnet' },
    { value: 'claude-3-opus-20240229', label: 'Claude 3 Opus' },
    { value: 'claude-3-sonnet-20240229', label: 'Claude 3 Sonnet' },
    { value: 'claude-3-haiku-20240307', label: 'Claude 3 Haiku' },
];

/**
 * Google Models
 */
export const GOOGLE_MODELS = [
    { value: 'gemini-2.0-flash-exp', label: 'Gemini 2.0 Flash (Experimental)' },
    { value: 'gemini-exp-1206', label: 'Gemini Experimental 1206' },
    { value: 'gemini-1.5-pro', label: 'Gemini 1.5 Pro' },
    { value: 'gemini-1.5-flash', label: 'Gemini 1.5 Flash' },
    { value: 'gemini-1.5-flash-8b', label: 'Gemini 1.5 Flash 8B' },
];

/**
 * Mistral Models
 */
export const MISTRAL_MODELS = [
    { value: 'mistral-large-latest', label: 'Mistral Large' },
    { value: 'mistral-medium-latest', label: 'Mistral Medium' },
    { value: 'mistral-small-latest', label: 'Mistral Small' },
    { value: 'open-mixtral-8x7b', label: 'Mixtral 8x7B' },
    { value: 'open-mixtral-8x22b', label: 'Mixtral 8x22B' },
];

/**
 * Cohere Models
 */
export const COHERE_MODELS = [
    { value: 'command-r-plus', label: 'Command R+' },
    { value: 'command-r', label: 'Command R' },
    { value: 'command', label: 'Command' },
    { value: 'command-light', label: 'Command Light' },
];

/**
 * Groq Models
 */
export const GROQ_MODELS = [
    { value: 'llama-3.1-70b-versatile', label: 'Llama 3.1 70B' },
    { value: 'llama-3.1-8b-instant', label: 'Llama 3.1 8B' },
    { value: 'mixtral-8x7b-32768', label: 'Mixtral 8x7B' },
    { value: 'gemma-7b-it', label: 'Gemma 7B' },
];

/**
 * OpenAI Whisper Models
 */
export const OPENAI_WHISPER_MODELS = [
    { value: 'whisper-1', label: 'Whisper-1' },
];

/**
 * Google Speech Models
 */
export const GOOGLE_SPEECH_MODELS = [
    { value: 'chirp_2', label: 'Chirp 2' },
    { value: 'chirp', label: 'Chirp' },
    { value: 'latest_long', label: 'Latest Long' },
    { value: 'latest_short', label: 'Latest Short' },
];

/**
 * Deepgram Models
 */
export const DEEPGRAM_MODELS = [
    { value: 'nova-2', label: 'Nova 2' },
    { value: 'nova', label: 'Nova' },
    { value: 'enhanced', label: 'Enhanced' },
    { value: 'base', label: 'Base' },
];

/**
 * OpenAI TTS Models
 */
export const OPENAI_TTS_MODELS = [
    { value: 'tts-1', label: 'TTS-1' },
    { value: 'tts-1-hd', label: 'TTS-1 HD' },
];

/**
 * ElevenLabs Models
 */
export const ELEVENLABS_MODELS = [
    { value: 'eleven_multilingual_v2', label: 'Multilingual V2' },
    { value: 'eleven_turbo_v2', label: 'Turbo V2' },
    { value: 'eleven_monolingual_v1', label: 'Monolingual V1' },
];

/**
 * Get models for a specific provider
 */
export function getModelsForProvider(provider: string): Array<{ value: string; label: string }> {
    switch (provider) {
        case 'openai':
            return OPENAI_MODELS;
        case 'anthropic':
            return ANTHROPIC_MODELS;
        case 'google':
            return GOOGLE_MODELS;
        case 'mistral':
            return MISTRAL_MODELS;
        case 'cohere':
            return COHERE_MODELS;
        case 'groq':
            return GROQ_MODELS;
        case 'openai_whisper':
            return OPENAI_WHISPER_MODELS;
        case 'google_speech':
            return GOOGLE_SPEECH_MODELS;
        case 'deepgram':
            return DEEPGRAM_MODELS;
        case 'openai_tts':
            return OPENAI_TTS_MODELS;
        case 'elevenlabs':
            return ELEVENLABS_MODELS;
        default:
            return [];
    }
}
