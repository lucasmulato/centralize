import { createFileRoute } from "@tanstack/react-router";
import { FAQS, STEPS, WA_HERO, WA_OFERTA } from "@/lib/content";

export const Route = createFileRoute("/como")({
  component: ComoPage,
});

function ComoPage() {
  return (
    <main className="page">
      <div className="wrap split">
        <div>
          <section className="panel panel-dark">
            <div className="pad">
              <h1 className="stack-title">
                Como<span>funciona</span>
              </h1>
              <p className="muted">
                Você me envia o que vende, eu monto a página e você começa a receber clientes no
                WhatsApp. Sem planos confusos e sem configuração difícil.
              </p>
              <div className="btn-row">
                <a
                  className="btn-flame"
                  href={WA_OFERTA}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Quero montar meu Centralize
                </a>
              </div>
            </div>
          </section>

          <section className="panel panel-paper" id="passos">
            <div className="pad">
              <h2 className="stack-title ink">
                Três<span>passos</span>
              </h2>
              <p>Você não precisa entender de site. Eu cuido de tudo.</p>
              <div className="steps">
                {STEPS.map((step, index) => (
                  <article className="step" key={step.title}>
                    <span className="num">{index + 1}</span>
                    <div>
                      <h3 className="section-label">{step.title}</h3>
                      <p>{step.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="panel panel-ash" id="duvidas">
            <div className="pad faq">
              <h2 className="stack-title">
                Dúvidas<span>comuns</span>
              </h2>
              {FAQS.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        <aside>
          <section className="panel panel-paper">
            <div className="pad">
              <h2 className="stack-title ink">
                Feito para<span>seu negócio</span>
              </h2>
              <h3 className="section-label">MEIs e autônomos</h3>
              <p>Um link profissional para apresentar o que você faz e falar no WhatsApp.</p>
              <h3 className="section-label">Comércios locais</h3>
              <p>Catálogo, preços e contato organizados para quem chega pelo celular.</p>
              <h3 className="section-label">Serviços e salões</h3>
              <p>Agenda, serviços e dúvidas resolvidas direto na conversa.</p>
            </div>
          </section>

          <section className="panel panel-dark">
            <div className="pad">
              <h2 className="stack-title">
                Quer<span>começar?</span>
              </h2>
              <p className="muted">Me mande uma mensagem e eu te digo como montar sua página.</p>
              <div className="btn-row">
                <a
                  className="btn-flame"
                  href={WA_HERO}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Falar no WhatsApp
                </a>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
