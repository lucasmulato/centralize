import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { PLANS, waLink } from "@/lib/content";

type Search = { plano?: string };

export const Route = createFileRoute("/contato")({
  validateSearch: (search: Record<string, unknown>): Search => {
    if (typeof search.plano === "string" && search.plano) return { plano: search.plano };
    return {};
  },
  component: ContatoPage,
});

function ContatoPage() {
  const { plano } = Route.useSearch();
  const [nome, setNome] = useState("");
  const [restaurante, setRestaurante] = useState("");
  const [cidade, setCidade] = useState("");
  const [escolha, setEscolha] = useState(plano || "completo");
  const [erro, setErro] = useState("");

  function enviar(event: FormEvent) {
    event.preventDefault();
    if (!nome.trim() || !restaurante.trim()) {
      setErro("Me diz seu nome e o nome do restaurante.");
      return;
    }
    setErro("");
    const planoNome = PLANS.find((item) => item.id === escolha)?.name ?? "ainda sem plano definido";
    const text = `Olá! Sou ${nome.trim()}, do restaurante ${restaurante.trim()}${
      cidade.trim() ? ` (${cidade.trim()})` : ""
    }. Quero saber mais sobre o CARDAPIFY. Plano de interesse: ${planoNome}.`;
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <main className="page">
      <div className="wrap">
        <section className="map-band">
          <div>
            <h1>Atendimento em todo o Brasil</h1>
            <p>O cardápio fica no ar. A conversa é pelo WhatsApp — sem precisar passar na loja.</p>
          </div>
        </section>
        <div className="split">
          <section className="panel panel-paper">
            <div className="pad addr">
              <h2 className="stack-title ink">
                Onde<span>falar</span>
              </h2>
              <h3>WhatsApp</h3>
              <p>(11) 98886-9469</p>
              <h3>Horário</h3>
              <p>Segunda a sexta, 9h às 18h</p>
              <p>Sábado, 9h às 13h</p>
              <h3>Como funciona a resposta</h3>
              <p>Mande mensagem a qualquer hora. Se eu estiver disponível, respondo na hora. Fora do horário, retorno no próximo expediente.</p>
            </div>
          </section>
          <section className="panel panel-dark">
            <div className="pad">
              <h2 className="stack-title">
                Fale<span>comigo</span>
              </h2>
              <p className="muted">Preencha e eu abro a conversa no WhatsApp com os seus dados.</p>
              <form className="form" onSubmit={enviar}>
                <label>
                  Seu nome
                  <input value={nome} onChange={(event) => setNome(event.target.value)} autoComplete="name" placeholder="Ex.: Marina" />
                </label>
                <label>
                  Nome do restaurante
                  <input value={restaurante} onChange={(event) => setRestaurante(event.target.value)} placeholder="Ex.: Cantina Bella Massa" />
                </label>
                <label>
                  Cidade
                  <input value={cidade} onChange={(event) => setCidade(event.target.value)} autoComplete="address-level2" placeholder="Ex.: São Paulo" />
                </label>
                <label>
                  Plano
                  <select value={escolha} onChange={(event) => setEscolha(event.target.value)}>
                    {PLANS.map((plan) => (
                      <option key={plan.id} value={plan.id}>
                        {plan.name} — {plan.price}
                      </option>
                    ))}
                    <option value="indefinido">Ainda não sei</option>
                  </select>
                </label>
                {erro ? (
                  <p className="error" role="alert">
                    {erro}
                  </p>
                ) : null}
                <button className="btn-flame" type="submit">
                  Enviar pelo WhatsApp
                </button>
              </form>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
