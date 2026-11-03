import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { parseMenuWithLLM } from "../src/lib/llm/parser.js";

function parseArgs() {
  const args = process.argv.slice(2);
  const options: { file?: string; url?: string; name?: string } = {};

  for (const arg of args) {
    if (arg.startsWith("--file=")) {
      options.file = arg.split("=")[1];
    } else if (arg.startsWith("--url=")) {
      options.url = arg.split("=")[1];
    } else if (arg.startsWith("--name=")) {
      options.name = arg.split("=")[1];
    }
  }
  return options;
}

const SAMPLE_BRAZILIAN_MENU = `
=== BAR & RESTAURANTE SABOR BRASIL ===
Entradas e Petiscos:
- Pastelzinho de Carne Seca com Catupiry (6 unidades): Massa crocante, carne seca desfiada e queijo catupiry cremoso. R$ 32,00 [Mais Pedido]
- Dadinhos de Tapioca com Geleia de Pimenta: Feitos com queijo coalho e tapioca granulada, servidos com geleia artesanal. R$ 28,00 [Vegano]
- Isca de Peixe Crocante com Molho Tártaro: Tiras de tilápia fresca empanadas na panko. R$ 44,50

Pratos Principais:
- Feijoada Completa Individual: Carnes nobres, arroz, couve refogada no alho, bisteca grelhada, torresmo e farofa. R$ 49,90 [Chef Choice]
- Picanha na Chapa com Mandioca na Manteiga de Garrafa: 350g de picanha fatiada acompanhada de farofa e vinagrete. R$ 68,00

Bebidas:
- Caipirinha Tradicional de Limão 350ml: Feita com cachaça artesanal e limão taiti. R$ 18,00
- Suco de Laranja Natural 500ml: Feito na hora sem conservantes. R$ 9,50
`;

async function main() {
  const { file, url, name } = parseArgs();

  console.log("==================================================");
  console.log(" CARDAPIFY: AUTOMATED SALES DEMO GENERATOR");
  console.log("==================================================");

  let rawContent = "";
  let restaurantName = name || "Demo Restaurante";

  if (file) {
    const fullPath = resolve(process.cwd(), file);
    if (!existsSync(fullPath)) {
      console.error(`[Error] Menu file not found at: ${fullPath}`);
      process.exit(1);
    }
    rawContent = readFileSync(fullPath, "utf-8");
    console.log(`[Info] Loaded menu file from: ${file}`);
  } else if (url) {
    console.log(`[Info] Fetching menu source from URL: ${url}`);
    try {
      const res = await fetch(url);
      rawContent = await res.text();
    } catch (err) {
      console.error(`[Error] Failed to fetch URL: ${(err as Error).message}`);
      process.exit(1);
    }
  } else {
    console.log("[Notice] No --file or --url specified. Using built-in sample Brazilian Restaurant Menu.");
    rawContent = SAMPLE_BRAZILIAN_MENU;
    restaurantName = name || "Sabor Brasil";
  }

  console.log(`[Inference] Parsing menu with LLM Provider...`);
  try {
    const menu = await parseMenuWithLLM(rawContent, restaurantName);
    const tenantSlug = `demo-${menu.tenantId}`;
    const liveDemoUrl = `https://cardapify-orcin.vercel.app/menu/${tenantSlug}`;

    console.log("\n================ PARSED RESULT ================");
    console.log(`Restaurant Name: ${menu.restaurantName}`);
    console.log(`Tenant Slug:     ${tenantSlug}`);
    console.log(`Categories:      ${menu.categories.length}`);
    menu.categories.forEach((cat) => {
      console.log(`  📁 ${cat.name} (${cat.items.length} items)`);
      cat.items.slice(0, 2).forEach((it) => {
        console.log(`     • ${it.name} - R$ ${it.price.toFixed(2)} ${it.badge ? `[${it.badge}]` : ""}`);
      });
      if (cat.items.length > 2) console.log(`     ... and ${cat.items.length - 2} more`);
    });

    console.log("\n================ SHAREABLE DEMO LINK ================");
    console.log(`🔗 Live Shareable URL: \x1b[32m${liveDemoUrl}\x1b[0m`);
    console.log("=====================================================\n");
  } catch (error) {
    console.error(`[Fatal] Failed to generate demo:`, error);
    process.exit(1);
  }
}

main();
