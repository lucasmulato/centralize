import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CATEGORIES, MENU, formatPrice, waLink, type Category, type Dish } from "@/lib/content";

type Search = { cat: Category };

export const Route = createFileRoute("/cardapio")({
  validateSearch: (search: Record<string, unknown>): Search => {
    const cat = search.cat;
    if (cat === "bebidas" || cat === "sobremesas" || cat === "comidas") return { cat };
    return { cat: "comidas" };
  },
  component: CardapioPage,
});

function CardapioPage() {
  const { cat } = Route.useSearch();
  const navigate = Route.useNavigate();
  const dishes = MENU[cat];
  const [picked, setPicked] = useState<string[]>([]);

  const selected = useMemo(() => {
    const all = Object.values(MENU).flat();
    return picked.map((id) => all.find((dish) => dish.id === id)).filter((dish): dish is Dish => Boolean(dish));
  }, [picked]);

  function toggle(id: string) {
    setPicked((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  }

  const [orderType, setOrderType] = useState<"mesa" | "delivery">("mesa");
  const [tableNum, setTableNum] = useState("04");

  const orderTextMesa = selected.length
    ? `*NOVO PEDIDO (MESA ${tableNum}) - Cantina Bella Massa*\n` +
      selected.map((dish) => `- ${dish.name} — ${formatPrice(dish)}`).join("\n") +
      `\n\n*Pedido feito no salão com Taxa Zero via Cardapify!*`
    : `Olá! Quero fazer um pedido na Mesa ${tableNum} da Cantina Bella Massa.`;

  const orderTextDelivery = selected.length
    ? `*PEDIDO DELIVERY DIRETO (ECONOMIA DE TAXAS) - Cantina Bella Massa*\n` +
      selected.map((dish) => `- ${dish.name} — ${formatPrice(dish)}`).join("\n") +
      `\n\n*Pedido direto com o restaurante sem taxas de app!*`
    : `Olá! Quero pedir delivery direto com a Cantina Bella Massa para economizar nas taxas.`;

  const photos = dishes.filter((dish) => dish.image).slice(0, 3);

  return (
    <main className="page">
      <div className="wrap split">
        <section className="panel panel-dark" aria-labelledby="menu-title">
          <div className="pad">
            <h1 id="menu-title" className="stack-title">
              Nosso<span>cardápio</span>
            </h1>
            <p className="muted">
              Demonstração da Cantina Bella Massa. Toque nos pratos para montar um pedido e enviar pelo WhatsApp — é o mesmo gesto do cliente na mesa.
            </p>
            <div className="cat-switch" role="group" aria-label="Seções do cardápio">
              {CATEGORIES.map((item) => (
                <button key={item.id} type="button" aria-pressed={item.id === cat} onClick={() => navigate({ search: { cat: item.id } })}>
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <hr className="rule" />
          <div className="pad">
            <h2 className="section-label">
              {CATEGORIES.find((item) => item.id === cat)?.label} <span aria-hidden="true">»</span>
            </h2>
            {photos.length > 0 ? (
              <div className={photos.length > 2 ? "photo-row three" : "photo-row"}>
                {photos.map((dish) => (
                  <figure className="menu-photo" key={dish.id}>
                    <img src={dish.image} alt="" />
                  </figure>
                ))}
              </div>
            ) : null}
            <div className="two-col" style={{ marginTop: 18 }}>
              {dishes.map((dish) => (
                <button
                  key={dish.id}
                  type="button"
                  className={picked.includes(dish.id) ? "dish-row is-on" : "dish-row"}
                  aria-pressed={picked.includes(dish.id)}
                  onClick={() => toggle(dish.id)}
                >
                  <span className="name">
                    {dish.name}
                    <small>{dish.desc}</small>
                  </span>
                  <span className="leaders" aria-hidden="true" />
                  <span className="cost">{formatPrice(dish)}</span>
                </button>
              ))}
            </div>
            <div className="order-bar" style={{ display: "flex", flexDirection: "column", gap: "0.75rem", alignItems: "stretch" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <p className="muted" style={{ margin: 0 }}>
                  {selected.length === 0 ? "Nenhum prato selecionado." : `${selected.length} ${selected.length === 1 ? "item" : "itens"} no pedido.`}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <label htmlFor="mesa-input" style={{ fontSize: "0.85rem", color: "#ccc" }}>Mesa:</label>
                  <input
                    id="mesa-input"
                    type="text"
                    value={tableNum}
                    onChange={(e) => setTableNum(e.target.value)}
                    style={{ width: "4rem", padding: "0.25rem 0.5rem", borderRadius: "4px", background: "#1e1e1e", border: "1px solid #444", color: "#fff", textAlign: "center" }}
                  />
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
                <a
                  className="btn-flame"
                  style={{ background: "#059669", textAlign: "center", fontSize: "0.85rem", padding: "0.6rem 0.5rem" }}
                  href={waLink(orderTextMesa)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Pedir na Mesa [{tableNum}]
                </a>
                <a
                  className="btn-flame"
                  style={{ background: "#10b981", color: "#022c22", fontWeight: 700, textAlign: "center", fontSize: "0.85rem", padding: "0.6rem 0.5rem" }}
                  href={waLink(orderTextDelivery)}
                  target="_blank"
                  rel="noreferrer"
                >
                  Pedir Direto (Economize)
                </a>
              </div>
            </div>
          </div>
        </section>

        <aside>
          <section className="panel panel-paper" aria-labelledby="phone-title">
            <div className="pad">
              <h2 id="phone-title" className="stack-title ink">
                Na mesa<span>do cliente</span>
              </h2>
              <div className="phone" role="group" aria-label="Prévia do cardápio no celular">
                <header>
                  <strong>Cantina Bella Massa</strong>
                  <span>Exemplo ilustrativo</span>
                </header>
                <ul>
                  {selected.length === 0 ? (
                    <li className="empty">Escolha pratos ao lado para ver o pedido aqui.</li>
                  ) : (
                    selected.map((dish) => (
                      <li key={dish.id}>
                        <span>
                          {dish.name}
                          <em>{dish.desc}</em>
                        </span>
                        <b>{formatPrice(dish)}</b>
                      </li>
                    ))
                  )}
                </ul>
              </div>
              <p className="muted" style={{ marginTop: 14 }}>
                Sem app e sem cadastro. A câmera lê o QR e o navegador abre esta página.
              </p>
              <Link className="btn-flame" to="/contato">
                Quero o do meu restaurante
              </Link>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
