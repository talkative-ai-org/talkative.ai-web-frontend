/**
 * Model Configuration Constants
 * 
 * Definitions for model parameters with descriptions and validation rules.
 */

export interface ModelParameter {
    name: string;
    label: string;
    description: string;
    helperText: string;
    type: 'number';
    step?: string;
    min?: string;
    max?: string;
    placeholder?: string;
    defaultValue?: number;
}

/**
 * Common LLM model parameters with detailed descriptions
 */
export const LLM_PARAMETERS: ModelParameter[] = [
    {
        name: 'temperature',
        label: 'Temperature',
        description: 'Controls randomness in responses. Lower values make output more focused and deterministic, higher values make it more creative and varied.',
        helperText: 'Range: 0.0 (deterministic) to 2.0 (very creative)',
        type: 'number',
        step: '0.1',
        min: '0',
        max: '2',
        placeholder: '0.7',
        defaultValue: 0.7,
    },
    {
        name: 'maxTokens',
        label: 'Max Tokens',
        description: 'Maximum number of tokens (words/pieces) the model can generate in the response. Controls output length.',
        helperText: 'Typical range: 256-4096 tokens',
        type: 'number',
        min: '1',
        placeholder: '2048',
        defaultValue: 2048,
    },
    {
        name: 'topP',
        label: 'Top P (Nucleus Sampling)',
        description: 'Controls diversity via nucleus sampling. Only tokens with cumulative probability up to this value are considered.',
        helperText: 'Range: 0.0 to 1.0. Use 1.0 for full vocabulary, lower for more focused responses',
        type: 'number',
        step: '0.1',
        min: '0',
        max: '1',
        placeholder: '1.0',
        defaultValue: 1.0,
    },
    {
        name: 'frequencyPenalty',
        label: 'Frequency Penalty',
        description: 'Reduces likelihood of repeating the same words/phrases. Positive values discourage repetition, negative values encourage it.',
        helperText: 'Range: -2.0 to 2.0. Use 0.0 for no penalty, positive to reduce repetition',
        type: 'number',
        step: '0.1',
        min: '-2',
        max: '2',
        placeholder: '0.0',
        defaultValue: 0.0,
    },
    {
        name: 'presencePenalty',
        label: 'Presence Penalty',
        description: 'Encourages the model to talk about new topics. Positive values increase likelihood of introducing new subjects.',
        helperText: 'Range: -2.0 to 2.0. Use 0.0 for no penalty, positive to encourage new topics',
        type: 'number',
        step: '0.1',
        min: '-2',
        max: '2',
        placeholder: '0.0',
        defaultValue: 0.0,
    },
];

/**
 * STT model parameters
 */
export const STT_PARAMETERS: ModelParameter[] = [
    {
        name: 'temperature',
        label: 'Temperature',
        description: 'Controls randomness in transcription. Lower values make output more conservative, higher values allow more variation.',
        helperText: 'Range: 0.0 (conservative) to 1.0 (varied)',
        type: 'number',
        step: '0.1',
        min: '0',
        max: '1',
        placeholder: '0.0',
        defaultValue: 0.0,
    },
];

/**
 * TTS model parameters
 */
export const TTS_PARAMETERS: ModelParameter[] = [
    {
        name: 'speed',
        label: 'Speech Speed',
        description: 'Controls the speed of generated speech. 1.0 is normal speed.',
        helperText: 'Range: 0.25 (very slow) to 4.0 (very fast)',
        type: 'number',
        step: '0.25',
        min: '0.25',
        max: '4',
        placeholder: '1.0',
        defaultValue: 1.0,
    },
];

/**
 * Get parameters for a specific model type
 */
export function getParametersForModelType(modelType: 'llm' | 'stt' | 'tts'): ModelParameter[] {
    switch (modelType) {
        case 'llm':
            return LLM_PARAMETERS;
        case 'stt':
            return STT_PARAMETERS;
        case 'tts':
            return TTS_PARAMETERS;
        default:
            return [];
    }
}
