import OpenAI from "openai";

export function getLLMClient(): OpenAI {
  const apiKey = process.env.GROQ_API_KEY;
  if (apiKey && apiKey.trim().length > 0) {
    return new OpenAI({
      baseURL: "https://api.groq.com/openai/v1",
      apiKey: apiKey,
    });
  }

  const ollamaBaseUrl = process.env.OLLAMA_BASE_URL || "http://localhost:11434/v1";
  return new OpenAI({
    baseURL: ollamaBaseUrl,
    apiKey: "ollama",
  });
}

export const TARGET_MODEL = (process.env.GROQ_API_KEY && process.env.GROQ_API_KEY.trim().length > 0)
  ? "llama-3.3-70b-versatile"
  : "qwen2.5-coder:7b";
