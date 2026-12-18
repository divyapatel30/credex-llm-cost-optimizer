
export type ModelPricing = {
    id: string;
    name: string;
    provider: string;

    // USD per 1 million tokens
    inputPricePerMillion: number;
    outputPricePerMillion: number;

    cachedInputPricePerMillion?: number;
    batchCachedInputPricePerMillion?: number;
    batchInputPricePerMillion?: number;
    batchOutputPricePerMillion?: number;

    qualityTier: "frontier" | "mid" | "small";
    sourceUrl: string;
    lastVerified: string;
};

export const modelPricing: ModelPricing[] = [
    // OpenAI
    {
        id: "gpt-6.3-astra",
        name: "GPT-6.3 Astra",
        provider: "OpenAI",
        inputPricePerMillion: 8,
        outputPricePerMillion: 40,
        cachedInputPricePerMillion: 0.4,
        batchInputPricePerMillion: 4,
        batchOutputPricePerMillion: 20,
        qualityTier: "frontier",
        sourceUrl: "https://developers.openai.com/api/docs/pricing",
        lastVerified: "2026-12-18",
    },
    {
        id: "gpt-6.1-terra",
        name: "GPT-6.1 Terra",
        provider: "OpenAI",
        inputPricePerMillion: 1,
        outputPricePerMillion: 5,
        cachedInputPricePerMillion: 0.05,
        batchInputPricePerMillion: 0.5,
        batchOutputPricePerMillion: 2.5,
        qualityTier: "mid",
        sourceUrl: "https://developers.openai.com/api/docs/pricing",
        lastVerified: "2026-12-18",
    },
    {
        id: "gpt-6-luna",
        name: "GPT-6 Luna",
        provider: "OpenAI",
        inputPricePerMillion: 0.1,
        outputPricePerMillion: 0.5,
        cachedInputPricePerMillion: 0.01,
        batchInputPricePerMillion: 0.05,
        batchOutputPricePerMillion: 0.25,
        qualityTier: "small",
        sourceUrl: "https://developers.openai.com/api/docs/pricing",
        lastVerified: "2026-12-18",
    },

    // Anthropic
    {
        id: "claude-fable-5.2",
        name: "Claude Fable 5.2",
        provider: "Anthropic",
        inputPricePerMillion: 8,
        outputPricePerMillion: 40,
        cachedInputPricePerMillion: 0.2,
        qualityTier: "frontier",
        sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
        lastVerified: "2026-12-18",
    },
    {
        id: "claude-sonnet-5.5",
        name: "Claude Sonnet 5.5",
        provider: "Anthropic",
        inputPricePerMillion: 2,
        outputPricePerMillion: 10,
        cachedInputPricePerMillion: 0.1,
        qualityTier: "mid",
        sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
        lastVerified: "2026-12-18",
    },
    {
        id: "claude-haiku-5.5",
        name: "Claude Haiku 5.5",
        provider: "Anthropic",
        inputPricePerMillion: 0.1,
        outputPricePerMillion: 0.5,
        cachedInputPricePerMillion: 0.01,
        qualityTier: "small",
        sourceUrl: "https://platform.claude.com/docs/en/about-claude/pricing",
        lastVerified: "2026-12-18",
    },
      {
    id: "gemini-4-carbon",
    name: "Gemini 4 Carbon",
    provider: "Google",
    inputPricePerMillion: 4,
    outputPricePerMillion: 20,
    cachedInputPricePerMillion: 0.20,
    batchInputPricePerMillion: 2,
    batchOutputPricePerMillion: 10,
    qualityTier: "frontier",
    sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    lastVerified: "2026-12-18",
  },
  {
    id: "gemini-4-hydrogen",
    name: "Gemini 4 Hydrogen",
    provider: "Google",
    inputPricePerMillion: 1.5,
    outputPricePerMillion: 7.5,
    cachedInputPricePerMillion: 0.075,
    batchInputPricePerMillion: 0.75,
    batchOutputPricePerMillion: 3.75,
    qualityTier: "mid",
    sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    lastVerified: "2026-12-18",
  },
  {
    id: "gemini-3.5-flash-lite",
    name: "Gemini 3.5 Flash-Lite",
    provider: "Google",
    inputPricePerMillion: 0.3,
    outputPricePerMillion: 2.5,
    cachedInputPricePerMillion: 0.03,
    batchInputPricePerMillion: 0.15,
    batchOutputPricePerMillion: 1.25,
    qualityTier: "small",
    sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    lastVerified: "2026-12-18",
  },
    // Mistral
  {
    id: "mistral-large-4",
    name: "Mistral Large 4",
    provider: "Mistral",
    inputPricePerMillion: 0.7,
    outputPricePerMillion: 2.1,
    cachedInputPricePerMillion: 0.07,
    batchInputPricePerMillion: 0.35,
    batchOutputPricePerMillion: 1.05,
    qualityTier: "frontier",
    sourceUrl: "https://docs.mistral.ai/inference/pricing",
    lastVerified: "2026-12-18",
  },
  {
    id: "mistral-small-4",
    name: "Mistral Small 4",
    provider: "Mistral",
    inputPricePerMillion: 0.15,
    outputPricePerMillion: 0.6,
    cachedInputPricePerMillion: 0.015,
    batchInputPricePerMillion: 0.075,
    batchOutputPricePerMillion: 0.3,
    qualityTier: "mid",
    sourceUrl: "https://docs.mistral.ai/inference/pricing",
    lastVerified: "2026-12-18",
  },
  {
    id: "ministral-3-3b",
    name: "Ministral 3 (3B)",
    provider: "Mistral",
    inputPricePerMillion: 0.1,
    outputPricePerMillion: 0.1,
    cachedInputPricePerMillion: 0.01,
    batchInputPricePerMillion: 0.05,
    batchOutputPricePerMillion: 0.05,
    qualityTier: "small",
    sourceUrl: "https://docs.mistral.ai/inference/pricing",
    lastVerified: "2026-12-18",
  },
    // DeepSeek
  {
    id: "deepseek-v4-pro",
    name: "DeepSeek V4 Pro",
    provider: "DeepSeek",
    inputPricePerMillion: 0.66,
    outputPricePerMillion: 1.98,
    cachedInputPricePerMillion: 0.022,
    qualityTier: "frontier",
    sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
    lastVerified: "2026-12-18",
  },
  {
    id: "deepseek-flash",
    name: "DeepSeek V4.1 Flash",
    provider: "DeepSeek",
    inputPricePerMillion: 0.30,
    outputPricePerMillion: 1.20,
    cachedInputPricePerMillion: 0.006,
    qualityTier: "small",
    sourceUrl: "https://api-docs.deepseek.com/quick_start/pricing/",
    lastVerified: "2026-12-18",
  },
    // Groq (hosted open-weight models)
  {
    id: "openai/gpt-oss-120b",
    name: "GPT-OSS 120B (Groq)",
    provider: "Groq",
    inputPricePerMillion: 0.33,
    outputPricePerMillion: 0.71,
    cachedInputPricePerMillion: 0.165,
    qualityTier: "frontier",
    sourceUrl: "https://console.groq.com/docs/models",
    lastVerified: "2026-12-18",
  },
  {
    id: "openai/gpt-oss-20b",
    name: "GPT-OSS 20B (Groq)",
    provider: "Groq",
    inputPricePerMillion: 0.17,
    outputPricePerMillion: 0.36,
    cachedInputPricePerMillion: 0.085,
    qualityTier: "small",
    sourceUrl: "https://console.groq.com/docs/models",
    lastVerified: "2026-12-18",
  },
];
