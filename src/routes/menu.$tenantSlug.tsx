import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ShoppingBag, Plus, Minus, ArrowRight, CheckCircle2 } from "lucide-react";
import { type CardapifyMenu, type MenuItem } from "@/lib/types/menu";
import { WHATSAPP } from "@/lib/content";

// Preloaded demo menus
export const DEMO_MENUS: Record<string, CardapifyMenu> = {
  "demo-boteco-do-ze": {
    tenantId: "demo-boteco-do-ze",
    restaurantName: "Boteco Tradicional do Zé",
    currency: "BRL",
    categories: [
      {
        categoryId: "petiscos-porcoes",
        name: "Petiscos & Porções",
        items: [
          {
            id: "coxinha-costela",
            name: "Coxinha de Costela com Catupiry (6 unid)",
            description: "Massa crocante de mandioca recheada com costela desfiada lentamente e Catupiry legítimo.",
            price: 36.9,
            badge: "Mais Pedido",
            available: true,
          },
          {
            id: "pastel-camarao",
            name: "Trio de Pastéis de Camarão",
            description: "Camarões frescos salteados com ervas finas e requeijão cremoso.",
            price: 28.5,
            badge: "Chef Choice",
            available: true,
          },
          {
            id: "batata-especial",
            name: "Batata Frita Rústica Especial",
            description: "Batatas crocantes com alecrim, alho confit e queijo parmesão ralado na hora.",
            price: 24.0,
            badge: "Vegano",
            available: true,
          },
        ],
      },
      {
        categoryId: "pratos-principais",
        name: "Pratos Principais",
        items: [
          {
            id: "parmegiana-file",
            name: "Filé Mignon à Parmegiana",
            description: "Acompanha arroz branco soltinho e batatas rústicas douradas.",
            price: 58.0,
            badge: "Mais Pedido",
            available: true,
          },
          {
            id: "moqueca-baiana",
            name: "Moqueca de Peixe e Frutos do Mar",
            description: "Peixe nobre com leite de coco artesanal, azeite de dendê e farofa crocante.",
            price: 64.9,
            badge: "Especial",
            available: true,
          },
        ],
      },
      {
        categoryId: "bebidas",
        name: "Bebidas & Chopps",
        items: [
          {
            id: "chopp-artesanal",
            name: "Chopp Artesanal IPA 500ml",
            description: "Chopp puro malte bem gelado na caneca congelada.",
            price: 16.0,
            available: true,
          },
          {
            id: "suco-maracuja",
            name: "Suco Natural de Maracujá 400ml",
            description: "Feito com a polpa da fruta fresca.",
            price: 11.5,
            available: true,
          },
        ],
      },
    ],
  },
};

export const Route = createFileRoute("/menu/$tenantSlug")({
  component: MenuStorefront,
});

function MenuStorefront() {
  const { tenantSlug } = Route.useParams();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [tableNumber, setTableNumber] = useState("Mesa 01");

  // Fallback demo menu if not found
  const menu: CardapifyMenu = useMemo(() => {
    if (DEMO_MENUS[tenantSlug]) {
      return DEMO_MENUS[tenantSlug];
    }
    return {
      tenantId: tenantSlug,
      restaurantName: tenantSlug.replace("demo-", "").replace(/-/g, " ").toUpperCase(),
      currency: "BRL",
      categories: DEMO_MENUS["demo-boteco-do-ze"].categories,
    };
  }, [tenantSlug]);

  const allItems = useMemo(() => {
    return menu.categories.flatMap((cat) => cat.items.map((it) => ({ ...it, categoryName: cat.name })));
  }, [menu]);

  const filteredItems = useMemo(() => {
    return allItems.filter((item) => {
      const matchCat =
        activeCategory === "all" ||
        menu.categories.find((c) => c.categoryId === activeCategory)?.items.some((i) => i.id === item.id);
      const matchSearch =
        searchQuery.trim() === "" ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [allItems, activeCategory, searchQuery, menu]);

  const cartItemsCount = useMemo(() => {
    return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  }, [cart]);

  const cartTotal = useMemo(() => {
    return Object.entries(cart).reduce((sum, [id, qty]) => {
      const it = allItems.find((i) => i.id === id);
      return sum + (it?.price || 0) * qty;
    }, 0);
  }, [cart, allItems]);

  const addToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const current = prev[id] || 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: current - 1 };
    });
  };

  const handleSendWhatsApp = (mode: "mesa" | "delivery") => {
    const itemsList = Object.entries(cart)
      .map(([id, qty]) => {
        const item = allItems.find((i) => i.id === id);
        if (!item) return null;
        return `• ${qty}x ${item.name} - R$ ${(item.price * qty).toFixed(2).replace(".", ",")}`;
      })
      .filter(Boolean)
      .join("\n");

    const header = mode === "mesa"
      ? `*🍽️ NOVO PEDIDO NA MESA [${tableNumber}] - ${menu.restaurantName}*\n_Taxa Zero no Salão / 100% Lucro do Restaurante_`
      : `*🛵 PEDIDO DIRETO DELIVERY / RETIRADA - ${menu.restaurantName}*\n_Economize nas Taxas dos Aplicativos!_\n*Cliente / Contato:* ${tableNumber}`;

    const message = `${header}\n-------------------------\n${itemsList}\n-------------------------\n*Total:* R$ ${cartTotal.toFixed(2).replace(".", ",")}\n\n_Página feita no Centralize_`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP}?text=${encoded}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-28">
      {/* Header Banner */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3 shadow-lg">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Centralize · Cardápio
            </span>
            <h1 className="text-xl font-bold text-white tracking-tight">{menu.restaurantName}</h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-full font-medium flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Aberto
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 pt-4 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar pratos, bebidas ou porções..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
          />
        </div>

        {/* Categories Pills */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none no-scrollbar">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              activeCategory === "all"
                ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 font-semibold"
                : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            Todos os itens
          </button>
          {menu.categories.map((cat) => (
            <button
              key={cat.categoryId}
              onClick={() => setActiveCategory(cat.categoryId)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                activeCategory === cat.categoryId
                  ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 font-semibold"
                  : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu Items List */}
        <div className="space-y-3">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-sm">
              Nenhum item encontrado com o termo buscado.
            </div>
          ) : (
            filteredItems.map((item) => {
              const qtyInCart = cart[item.id] || 0;
              return (
                <div
                  key={item.id}
                  className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-4 flex gap-4 items-start shadow-sm hover:border-slate-700/60 transition-all"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-slate-100 text-base">{item.name}</h3>
                      {item.badge && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed mb-3 line-clamp-2">{item.description}</p>
                    <div className="text-sm font-bold text-emerald-400">
                      R$ {item.price.toFixed(2).replace(".", ",")}
                    </div>
                  </div>

                  {/* Add / Qty Controls */}
                  <div className="flex items-center gap-2 self-end">
                    {qtyInCart > 0 ? (
                      <div className="flex items-center bg-slate-800 border border-slate-700 rounded-xl p-1 gap-2">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg bg-slate-700 hover:bg-slate-600 text-white transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold text-white px-1">{qtyInCart}</span>
                        <button
                          onClick={() => addToCart(item.id)}
                          className="w-7 h-7 flex items-center justify-center rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(item.id)}
                        className="bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 border border-emerald-500/30 rounded-xl px-3 py-2 text-xs font-semibold transition-all flex items-center gap-1.5"
                      >
                        <Plus className="w-4 h-4" />
                        Adicionar
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>

      {/* Floating Bottom Cart Bar */}
      {cartItemsCount > 0 && (
        <div className="fixed bottom-4 left-0 right-0 z-50 px-4">
          <div className="max-w-2xl mx-auto bg-emerald-500 text-slate-950 rounded-2xl p-3.5 shadow-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-950/15 flex items-center justify-center font-bold text-slate-950">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-900/80">
                  {cartItemsCount} {cartItemsCount === 1 ? "item selecionado" : "itens selecionados"}
                </div>
                <div className="text-base font-extrabold text-slate-950">
                  R$ {cartTotal.toFixed(2).replace(".", ",")}
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowOrderModal(true)}
              className="bg-slate-950 hover:bg-slate-900 text-emerald-400 font-semibold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-md"
            >
              Ver Pedido
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Order Summary & WhatsApp Modal */}
      {showOrderModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-md p-6 space-y-4 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                Resumo do Pedido
              </h2>
              <button
                onClick={() => setShowOrderModal(false)}
                className="text-xs text-slate-400 hover:text-white"
              >
                Fechar
              </button>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-400">Identificação (Mesa ou Nome):</label>
              <input
                type="text"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* List */}
            <div className="max-h-60 overflow-y-auto space-y-2 pr-1">
              {Object.entries(cart).map(([id, qty]) => {
                const item = allItems.find((i) => i.id === id);
                if (!item) return null;
                return (
                  <div key={id} className="flex justify-between items-center text-xs py-1 border-b border-slate-800/50">
                    <span className="text-slate-300 font-medium">
                      {qty}x {item.name}
                    </span>
                    <span className="font-bold text-emerald-400">
                      R$ {(item.price * qty).toFixed(2).replace(".", ",")}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex justify-between items-center text-sm font-bold border-t border-slate-800">
              <span className="text-slate-300">Total:</span>
              <span className="text-emerald-400 text-base">R$ {cartTotal.toFixed(2).replace(".", ",")}</span>
            </div>

            <div className="space-y-2 pt-1">
              <button
                onClick={() => handleSendWhatsApp("mesa")}
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-3 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 text-xs sm:text-sm transition-all"
              >
                <span>🍽️ Pedir na Mesa [{tableNumber}]</span>
              </button>

              <button
                onClick={() => handleSendWhatsApp("delivery")}
                className="w-full bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-emerald-500/30 font-semibold py-2.5 rounded-2xl flex items-center justify-center gap-2 text-xs transition-all"
              >
                <span>🛵 Pedir Direto com o Restaurante (Economize nas Taxas)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
