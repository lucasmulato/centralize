import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { WA_DIAGNOSTICO, waLink } from "@/lib/content";

export const Route = createFileRoute("/contato")({
  component: ContatoPage,
});

function ContatoPage() {
  const [nome, setNome] = useState("");
  const [negocio, setNegocio] = useState("");
  const [cidade, setCidade] = useState("");
  const [erro, setErro] = useState("");

  function enviar(event: FormEvent) {
    event.preventDefault();
    if (!nome.trim() || !negocio.trim()) {
      setErro("Me diz seu nome e o nome do seu negócio.");
      return;
    }
    setErro("");
    const text = `Olá Lucas! Sou ${nome.trim()}, do negócio ${negocio.trim()}${
      cidade.trim() ? ` (${cidade.trim()})` : ""
    }. Quero saber como o Centralize pode me ajudar a receber mais clientes no WhatsApp.`;
    window.open(waLink(text), "_blank", "noopener,noreferrer");
  }

  return (
    <main className="page">
      <div className="wrap">
        <section className="map-band">
          <div>
            <h1>Fale comigo</h1>
            <p>
              Atendimento em todo o Brasil. A conversa é pelo WhatsApp — sem precisar passar na loja.
            </p>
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
              <p>Mande mensagem a qualquer hora. Se eu estiver disponível, respondo na hora.</p>
              <div className="btn-row">
                <a
                  className="btn-flame"
                  href={WA_DIAGNOSTICO}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Pedir diagnóstico rápido
                </a>
              </div>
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
                  <input
                    value={nome}
                    onChange={(event) => setNome(event.target.value)}
                    autoComplete="name"
                    placeholder="Ex.: Marina"
                  />
                </label>
                <label>
                  Nome do negócio
                  <input
                    value={negocio}
                    onChange={(event) => setNegocio(event.target.value)}
                    placeholder="Ex.: Studio Marina"
                  />
                </label>
                <label>
                  Cidade (opcional)
                  <input
                    value={cidade}
                    onChange={(event) => setCidade(event.target.value)}
                    autoComplete="address-level2"
                    placeholder="Ex.: São Paulo"
                  />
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
