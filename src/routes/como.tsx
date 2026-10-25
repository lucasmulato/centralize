import { createFileRoute, Link } from "@tanstack/react-router";
import { FAQS, PLANS, STEPS } from "@/lib/content";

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
                Quem<span>somos</span>
              </h1>
              <img src="/img/scene-table.jpg" alt="Mesa de restaurante pronta para o cardápio digital" />
              <h2 className="section-label" style={{ marginTop: 16 }}>
                Um cardápio que o cliente abre com a câmera
              </h2>
              <p className="muted">
                O CARDAPIFY é o site de cardápio do seu restaurante. O cliente aponta o celular, escolhe e pede. Você para de reimprimir papel toda vez que o preço muda.
              </p>
              <Link className="btn-flame" to="/contato">
                Quero começar
              </Link>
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
                Para quem<span>serve</span>
              </h2>
              <h3 className="section-label">Para o cliente</h3>
              <p>Abre pela câmera, vê preço na hora e não baixa aplicativo.</p>
              <h3 className="section-label">Para o dono</h3>
              <p>Muda prato e preço sem reimprimir e tira do ar o que acabou.</p>
              <h3 className="section-label">Para a equipe</h3>
              <p>Menos higienização de cardápio e o pedido chega organizado.</p>
            </div>
          </section>
        </aside>
      </div>

      <div className="wrap" id="planos">
        <section className="panel panel-dark">
          <div className="pad">
            <h2 className="stack-title">
              Nossos<span>planos</span>
            </h2>
            <p className="muted">Valores de exemplo. Ajuste conforme o tamanho do seu restaurante.</p>
            <div className="plan-grid">
              {PLANS.map((plan) => (
                <article key={plan.id} className={plan.tone === "hot" ? "plan plan-hot" : plan.tone === "ash" ? "plan plan-ash" : "plan plan-dark"}>
                  <h3>{plan.name}</h3>
                  <p className="figure">
                    {plan.price}
                    <small>{plan.note}</small>
                  </p>
                  <ul>
                    {plan.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <Link className="btn-flame" to="/contato" search={{ plano: plan.id }}>
                    {plan.cta}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
