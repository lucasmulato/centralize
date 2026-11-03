import { getLLMClient, TARGET_MODEL } from "./client";
import { type CardapifyMenu } from "../types/menu";

function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

const SYSTEM_PROMPT = `You are an expert restaurant menu parser for Cardapify.
Convert any unstructured restaurant menu text, markdown, or raw JSON into a structured, validated Cardapify JSON schema.

Schema requirements:
- "tenantId": string (kebab-case slug derived from restaurantName)
- "restaurantName": string (identified or default to "Restaurante Exemplo")
- "currency": "BRL"
- "categories": Array of objects:
  - "categoryId": string (kebab-case slug)
  - "name": string (e.g., "Entradas", "Pratos Principais", "Bebidas", "Sobremesas")
  - "items": Array of objects:
    - "id": string (unique kebab-case slug)
    - "name": string
    - "description": string
    - "price": number (float, e.g. 29.90, do not include R$ or currency symbols)
    - "imageUrl": string (optional, leave undefined or empty if not provided)
    - "available": boolean (default true)
    - "badge": string (optional, e.g. "Mais Pedido", "Chef Choice", "Vegano")

CRITICAL: Return ONLY raw, valid JSON. Do not include markdown codeblocks (no \`\`\`json), explanations, or notes.`;

function cleanJsonText(raw: string): string {
  let cleaned = raw.trim();
  if (cleaned.startsWith("```json")) {
    cleaned = cleaned.replace(/^```json\s*/i, "").replace(/\s*```$/, "");
  } else if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```\s*/, "").replace(/\s*```$/, "");
  }
  return cleaned.trim();
}

export async function parseMenuWithLLM(rawInput: string, restaurantNameHint?: string): Promise<CardapifyMenu> {
  const client = getLLMClient();
  const userContent = restaurantNameHint 
    ? `Restaurant Name Hint: ${restaurantNameHint}\n\nMenu Content:\n${rawInput}`
    : `Menu Content:\n${rawInput}`;

  try {
    const response = await client.chat.completions.create({
      model: TARGET_MODEL,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userContent },
      ],
      response_format: { type: "json_object" },
      temperature: 0.1,
    });

    const outputText = response.choices[0]?.message?.content || "{}";
    const parsed = JSON.parse(cleanJsonText(outputText)) as CardapifyMenu;
    validateMenu(parsed);
    return parsed;
  } catch (firstErr) {
    // 1-retry backoff mechanism with simplified prompt
    try {
      const retryResponse = await client.chat.completions.create({
        model: TARGET_MODEL,
        messages: [
          {
            role: "system",
            content: "You must return ONLY raw valid JSON matching Cardapify schema. No prose. No markdown."
          },
          {
            role: "user",
            content: `Fix and convert this menu into strict Cardapify JSON schema with tenantId, restaurantName, currency (BRL), and categories with items:\n${rawInput}`
          }
        ],
        temperature: 0.0,
      });

      const retryText = retryResponse.choices[0]?.message?.content || "{}";
      const parsedRetry = JSON.parse(cleanJsonText(retryText)) as CardapifyMenu;
      validateMenu(parsedRetry);
      return parsedRetry;
    } catch (retryErr) {
      throw new Error(`Failed to parse menu JSON after retry: ${(retryErr as Error).message}. Initial error: ${(firstErr as Error).message}`);
    }
  }
}

function validateMenu(menu: CardapifyMenu): void {
  if (!menu.restaurantName) {
    menu.restaurantName = "Restaurante";
  }
  if (!menu.tenantId) {
    menu.tenantId = slugify(menu.restaurantName);
  }
  if (!menu.currency) {
    menu.currency = "BRL";
  }
  if (!Array.isArray(menu.categories)) {
    menu.categories = [];
  }
  menu.categories.forEach((cat, cIdx) => {
    if (!cat.categoryId) cat.categoryId = slugify(cat.name || `cat-${cIdx}`);
    if (!Array.isArray(cat.items)) cat.items = [];
    cat.items.forEach((item, iIdx) => {
      if (!item.id) item.id = slugify(item.name || `item-${cIdx}-${iIdx}`);
      if (typeof item.price !== "number") {
        item.price = parseFloat(String(item.price).replace(/[^0-9.,]/g, "").replace(",", ".")) || 0;
      }
      if (item.available === undefined) item.available = true;
    });
  });
}
