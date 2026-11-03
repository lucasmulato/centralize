import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { HeroSlider } from "@/components/slider";
import { BENEFITS, GALLERY, MENU, PLANS, waLink } from "@/lib/content";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const specials = MENU.comidas.slice(0, 4);
  const photos = GALLERY.slice(0, 4);
  const completo = PLANS[1];

  return (
    <main className="page">
      <div className="wrap home-grid">
        <div>
          <section className="panel panel-dark" aria-labelledby="beneficios">
            <div className="pad">
              <h2 id="beneficios" className="stack-title">
                Queremos o melhor<span>para o seu restaurante</span>
              </h2>
            </div>
            <hr className="rule" />
            {BENEFITS.map((item) => (
              <div key={item.title}>
                <article className="event pad">
                  <img src={item.image} alt={item.alt} />
                  <h3>
                    <Link to={item.href}>{item.title}</Link>
                  </h3>
                  <p className="muted">{item.text}</p>
                </article>
                <hr className="rule" />
              </div>
            ))}
            <div className="pad">
              <Link className="btn-flame" to="/como">
                Ver tudo
              </Link>
            </div>
          </section>

          <section className="panel panel-ash" aria-labelledby="fale">
            <div className="pad">
              <h2 id="fale" className="stack-title">
                Fale<span>comigo</span>
              </h2>
            </div>
            <hr className="rule" />
            <div className="pad">
              <ul className="socials">
                <li>
                  <a href={waLink("Olá! Quero saber mais sobre o CARDAPIFY.")} target="_blank" rel="noreferrer">
                    <MessageCircle aria-hidden="true" />
                    <span className="sr">WhatsApp</span>
                  </a>
                </li>
                <li>
                  <Link to="/contato">
                    <Phone aria-hidden="true" />
                    <span className="sr">Contato</span>
                  </Link>
                </li>
              </ul>
            </div>
          </section>
        </div>

        <div className="col-center">
          <HeroSlider />
          <div className="btn-row">
            <Link className="btn-flame" to="/contato">
              Quero o cardápio do meu restaurante
            </Link>
            <Link className="btn-flame" to="/como" hash="planos">
              Ver planos
            </Link>
          </div>

          <section className="panel panel-dark" style={{ marginTop: "1rem", border: "1px solid rgba(16, 185, 129, 0.4)" }}>
            <div className="pad">
              <span style={{ color: "#34d399", fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.05em" }}>
                Missão & Parceria Real
              </span>
              <h2 style={{ fontSize: "1.25rem", margin: "0.25rem 0 0.5rem 0", color: "#fff" }}>
                O parceiro que faltava para o seu restaurante lucrar mais
              </h2>
              <p className="muted" style={{ fontSize: "0.9rem", lineHeight: 1.5, margin: 0 }}>
                Chega de perder até 27% em taxas de entrega para clientes que já são seus. Centralize o salão e o delivery próprio em um único facilitador inteligente.
              </p>
            </div>
          </section>

          <section className="panel panel-paper" aria-labelledby="especiais">
            <div className="pad">
              <h2 id="especiais" className="stack-title ink">
                Cardápio<span>especial</span>
              </h2>
            </div>
            <hr className="rule" />
            <div className="pad">
              <p className="muted">Exemplo ilustrativo da Cantina Bella Massa. É assim que o cliente vê prato e preço.</p>
              <div className="specials">
                {specials.map((dish) => (
                  <article className="special" key={dish.id}>
                    {dish.image ? <img src={dish.image} alt="" /> : null}
                    <h3>
                      <Link to="/cardapio" search={{ cat: "comidas" }}>
                        {dish.name}
                      </Link>
                    </h3>
                    <p>{dish.desc}</p>
                    <p className="price">
                      <small className="prefix">R$</small>
                      {dish.reais}
                      <small>,{dish.cents}</small>
                    </p>
                  </article>
                ))}
              </div>
            </div>
            <hr className="rule" />
            <div className="pad">
              <Link className="btn-flame" to="/cardapio" search={{ cat: "comidas" }}>
                Ver cardápio
              </Link>
            </div>
          </section>

          <section className="panel panel-paper" aria-labelledby="fotos">
            <div className="pad">
              <h2 id="fotos" className="stack-title ink">
                Últimas<span>fotos</span>
              </h2>
            </div>
            <hr className="rule" />
            <div className="pad">
              <div className="shot-grid">
                {photos.map((shot) => (
                  <Link key={shot.src + shot.sub} className="shot" to="/galeria">
                    <img src={shot.src} alt={shot.alt} />
                    <span className="veil">
                      <span>
                        <strong>{shot.title}</strong>
                        <span>{shot.sub}</span>
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
              <div className="btn-row">
                <Link className="btn-flame" to="/galeria">
                  Ver galeria
                </Link>
              </div>
            </div>
          </section>
        </div>

        <div>
          <section className="panel panel-ember" aria-labelledby="horas">
            <div className="pad">
              <h2 id="horas" className="stack-title">
                Nosso<span>horário</span>
              </h2>
            </div>
            <hr className="rule" />
            <div className="pad">
              <ul className="hours">
                <li>
                  <p className="when">Segunda a sexta</p>
                  <p>9h às 18h</p>
                </li>
                <li>
                  <p className="when">Sábado</p>
                  <p>9h às 13h</p>
                </li>
              </ul>
              <p>Mande mensagem a qualquer hora. Se eu estiver disponível, respondo na hora.</p>
            </div>
          </section>

          <section className="panel panel-ash" aria-labelledby="reserva">
            <div className="pad">
              <h2 id="reserva" className="stack-title">
                Chama no<span>WhatsApp</span>
              </h2>
            </div>
            <hr className="rule" />
            <div className="pad">
              <div className="phone-box">
                <Phone size={40} aria-hidden="true" />
                <p className="tel">(11) 98886-9469</p>
                <p className="muted">Me conta o nome do restaurante e manda o cardápio como estiver: foto, PDF ou texto.</p>
              </div>
              <a className="btn-flame" href={waLink("Olá! Quero o cardápio digital do meu restaurante.")} target="_blank" rel="noreferrer">
                Abrir conversa
              </a>
            </div>
          </section>

          <section className="panel panel-dark" aria-labelledby="historia">
            <div className="pad">
              <h2 id="historia" className="stack-title">
                Como<span>funciona</span>
              </h2>
              <p className="muted">Você não precisa entender de site. Eu cuido de tudo, do cardápio impresso ao QR da mesa.</p>
              <ol className="plain-list">
                <li className="muted">1. Você envia os pratos e os preços.</li>
                <li className="muted">2. Eu monto o site com a cara do restaurante.</li>
                <li className="muted">3. Você recebe o QR code e cola na mesa.</li>
              </ol>
              <Link className="btn-flame" to="/como">
                Ler mais
              </Link>
            </div>
          </section>

          <section className="panel panel-ash" aria-labelledby="planos-mini">
            <div className="pad">
              <h2 id="planos-mini" className="stack-title">
                Planos
              </h2>
            </div>
            <hr className="rule" />
            <div className="pad">
              <article className="quote">
                <div className="bubble">
                  <p>
                    O plano {completo.name} sai {completo.price} {completo.note}: cardápio, WhatsApp, domínio e preço atualizado sem limite.
                  </p>
                </div>
                <Link to="/como" hash="planos">
                  Ver os três planos
                </Link>
              </article>
              <p className="muted">Tem também o Essencial, pagamento único, e o Rede para várias unidades.</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
