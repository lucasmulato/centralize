import { describe, it } from "node:test";
import assert from "node:assert";
import { getLLMClient, TARGET_MODEL } from "./client.ts";

describe("LLMProvider Configuration & Fallback", () => {
  it("creates an OpenAI client instance pointing to appropriate endpoint", () => {
    const client = getLLMClient();
    assert.ok(client);
    assert.ok(typeof TARGET_MODEL === "string");
  });

  it("targets llama-3.3-70b-versatile when GROQ_API_KEY is present or qwen2.5-coder:7b when absent", () => {
    if (process.env.GROQ_API_KEY) {
      assert.strictEqual(TARGET_MODEL, "llama-3.3-70b-versatile");
    } else {
      assert.strictEqual(TARGET_MODEL, "qwen2.5-coder:7b");
    }
  });
});
