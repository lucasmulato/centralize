import { parseMenuWithLLM } from "@/lib/llm/parser";

interface ServerEvent {
  url: URL;
  req: { method: string; headers: Headers };
}

export default async function apiMenuParseMiddleware(
  event: ServerEvent,
  next: () => unknown | Promise<unknown>,
): Promise<unknown> {
  const method = (event.req.method ?? "GET").toUpperCase();
  const path = event.url.pathname;

  if (path === "/api/v1/menus/parse") {
    if (method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed. Use POST." }), {
        status: 405,
        headers: { "content-type": "application/json" },
      });
    }

    try {
      let body: any = {};
      if (event.req.headers.get("content-type")?.includes("application/json")) {
        // In Nitro / h3 request environment, parse incoming body stream or fallback
        const text = await new Response((event as any).req.body).text();
        body = text ? JSON.parse(text) : {};
      }

      const rawText = body?.rawText || body?.content || body?.menuText;
      const name = body?.restaurantName || body?.name;

      if (!rawText || typeof rawText !== "string") {
        return new Response(
          JSON.stringify({ error: "Missing required string property: rawText (or content/menuText)" }),
          {
            status: 400,
            headers: { "content-type": "application/json" },
          }
        );
      }

      const menu = await parseMenuWithLLM(rawText, name);
      return new Response(JSON.stringify({ success: true, menu }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    } catch (error) {
      return new Response(
        JSON.stringify({
          success: false,
          error: (error as Error).message || "Failed to parse menu",
        }),
        {
          status: 500,
          headers: { "content-type": "application/json" },
        }
      );
    }
  }

  return next();
}
