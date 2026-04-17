export interface ModelRecord {
    id: number;
    name: string;
    provider: string;
    category: string;
    contextWindow: number;
    inputCostPer1k: number;
    outputCostPer1k: number;
    status: string;
    region: string;
}

const MODELS: ModelRecord[] = [
    { id: 1, name: 'GPT-4o', provider: 'OpenAI', category: 'Chat', contextWindow: 128000, inputCostPer1k: 0.0025, outputCostPer1k: 0.01, status: 'available', region: 'East US' },
    { id: 2, name: 'GPT-4o Mini', provider: 'OpenAI', category: 'Chat', contextWindow: 128000, inputCostPer1k: 0.00015, outputCostPer1k: 0.0006, status: 'available', region: 'East US' },
    { id: 3, name: 'o1', provider: 'OpenAI', category: 'Reasoning', contextWindow: 200000, inputCostPer1k: 0.015, outputCostPer1k: 0.06, status: 'available', region: 'East US' },
    { id: 4, name: 'o3 Mini', provider: 'OpenAI', category: 'Reasoning', contextWindow: 200000, inputCostPer1k: 0.0011, outputCostPer1k: 0.0044, status: 'preview', region: 'East US' },
    { id: 5, name: 'Claude 3.5 Sonnet', provider: 'Anthropic', category: 'Chat', contextWindow: 200000, inputCostPer1k: 0.003, outputCostPer1k: 0.015, status: 'available', region: 'West US' },
    { id: 6, name: 'Claude 3.5 Haiku', provider: 'Anthropic', category: 'Chat', contextWindow: 200000, inputCostPer1k: 0.0008, outputCostPer1k: 0.004, status: 'available', region: 'West US' },
    { id: 7, name: 'Claude 3 Opus', provider: 'Anthropic', category: 'Chat', contextWindow: 200000, inputCostPer1k: 0.015, outputCostPer1k: 0.075, status: 'limited', region: 'West US' },
    { id: 8, name: 'Gemini 2.0 Flash', provider: 'Google', category: 'Chat', contextWindow: 1000000, inputCostPer1k: 0.0001, outputCostPer1k: 0.0004, status: 'available', region: 'East US' },
    { id: 9, name: 'Gemini 1.5 Pro', provider: 'Google', category: 'Chat', contextWindow: 2000000, inputCostPer1k: 0.00125, outputCostPer1k: 0.005, status: 'available', region: 'West Europe' },
    { id: 10, name: 'Gemini 1.5 Flash', provider: 'Google', category: 'Chat', contextWindow: 1000000, inputCostPer1k: 0.0000375, outputCostPer1k: 0.00015, status: 'available', region: 'West Europe' },
    { id: 11, name: 'Phi-4', provider: 'Microsoft', category: 'Reasoning', contextWindow: 16384, inputCostPer1k: 0.000125, outputCostPer1k: 0.0005, status: 'available', region: 'East US' },
    { id: 12, name: 'Phi-3.5 Mini', provider: 'Microsoft', category: 'Chat', contextWindow: 128000, inputCostPer1k: 0.000125, outputCostPer1k: 0.0005, status: 'available', region: 'East US' },
    { id: 13, name: 'Llama 3.3 70B', provider: 'Meta', category: 'Chat', contextWindow: 128000, inputCostPer1k: 0.00023, outputCostPer1k: 0.00040, status: 'available', region: 'East US' },
    { id: 14, name: 'Llama 3.2 11B', provider: 'Meta', category: 'Chat', contextWindow: 128000, inputCostPer1k: 0.00016, outputCostPer1k: 0.00016, status: 'available', region: 'West US' },
    { id: 15, name: 'Mistral Large 2', provider: 'Mistral', category: 'Code', contextWindow: 128000, inputCostPer1k: 0.002, outputCostPer1k: 0.006, status: 'available', region: 'West Europe' },
    { id: 16, name: 'Mistral Small', provider: 'Mistral', category: 'Code', contextWindow: 32000, inputCostPer1k: 0.0002, outputCostPer1k: 0.0006, status: 'available', region: 'West Europe' },
    { id: 17, name: 'Codestral', provider: 'Mistral', category: 'Code', contextWindow: 32000, inputCostPer1k: 0.0003, outputCostPer1k: 0.0009, status: 'preview', region: 'West Europe' },
    { id: 18, name: 'text-embedding-3-large', provider: 'OpenAI', category: 'Embedding', contextWindow: 8191, inputCostPer1k: 0.000013, outputCostPer1k: 0, status: 'available', region: 'East US' },
    { id: 19, name: 'DALL-E 3', provider: 'OpenAI', category: 'Image', contextWindow: 4000, inputCostPer1k: 0, outputCostPer1k: 0, status: 'available', region: 'East US' },
    { id: 20, name: 'Whisper', provider: 'OpenAI', category: 'Audio', contextWindow: 0, inputCostPer1k: 0.00006, outputCostPer1k: 0, status: 'available', region: 'East US' },
];

export const DEMO_DATA = {
    models: MODELS,
    total: MODELS.length,
    generatedAt: new Date().toISOString(),
};
