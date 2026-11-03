import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { waLink } from "@/lib/content";
import { ValueProps } from "@/components/landing/ValueProps";
import { RoiCalculator } from "@/components/landing/RoiCalculator";
import { PhoneMockup } from "@/components/landing/PhoneMockup";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Cardapify — Pare de pagar 27% de taxa para quem já é seu cliente" },
      {
        name: "description",
        content:
          "Hub de pedidos que centraliza o salão, o WhatsApp e o delivery próprio do seu restaurante. Taxa zero no salão. QR code nas mesas. 100% do lucro é seu.",
      },
      { property: "og:title", content: "Cardapify — Hub de Pedidos para Restaurantes" },
      { property: "og:description", content: "Pare de perder 27% em taxas. Centralize o salão e o delivery direto em um único link." },
      { property: "og:type", content: "website" },
    ],
  }),
});

function Home() {
  const ctaHref = waLink("Olá! Quero criar o cardápio digital do meu restaurante gratuitamente.");

  return (
    <main className="cfy-landing">
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="cfy-hero" aria-labelledby="hero-heading">
        <div className="cfy-wrap cfy-hero__inner">
          <div className="cfy-hero__copy">
            <span className="cfy-badge">Hub All-in-One para Restaurantes</span>
            <h1 id="hero-heading" className="cfy-hero__heading">
              Pare de pagar{" "}
              <span className="cfy-hero__accent">27% de taxa</span>{" "}
              para quem já é seu cliente.
            </h1>
            <p className="cfy-hero__sub">
              O hub inteligente que centraliza o salão, o WhatsApp e o delivery
              próprio do seu restaurante em um único link. Sem mensalidades abusivas.
              Sem intermediários.
            </p>
            <div className="cfy-hero__actions">
              <a
                href={ctaHref}
                target="_blank"
                rel="noreferrer"
                className="cfy-btn cfy-btn--primary cfy-btn--lg"
              >
                Criar Cardápio Gratuito <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a href="/cardapio?cat=comidas" className="cfy-btn cfy-btn--ghost cfy-btn--lg">
                Ver demonstração ao vivo <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <p className="cfy-hero__proof">
              ✓ Sem cartão de crédito &nbsp;·&nbsp; ✓ Ativo em menos de 24h &nbsp;·&nbsp; ✓ Taxa zero no salão
            </p>
          </div>
          <div className="cfy-hero__visual" aria-hidden="true">
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF BAR ─────────────────────────────────── */}
      <div className="cfy-proof-bar">
        <div className="cfy-wrap cfy-proof-bar__inner">
          <span>🇧🇷 Feito para o restaurante brasileiro</span>
          <span className="cfy-proof-bar__sep" aria-hidden="true">·</span>
          <span>Pedido no QR → WhatsApp em &lt; 30 segundos</span>
          <span className="cfy-proof-bar__sep" aria-hidden="true">·</span>
          <span>Funciona em qualquer celular, sem app</span>
        </div>
      </div>

      {/* ── VALUE PROPS ──────────────────────────────────────── */}
      <section className="cfy-section" aria-labelledby="value-heading">
        <div className="cfy-wrap">
          <h2 id="value-heading" className="cfy-section__heading">
            Por que restaurantes estão migrando para o Cardapify?
          </h2>
          <p className="cfy-section__sub">
            Chega de depender de plataformas que cobram caro pelos seus próprios clientes.
          </p>
          <ValueProps />
        </div>
      </section>

      {/* ── ROI CALCULATOR ───────────────────────────────────── */}
      <section className="cfy-section cfy-section--alt" aria-labelledby="calc-heading">
        <div className="cfy-wrap">
          <h2 id="calc-heading" className="cfy-section__heading">
            Quanto você está perdendo agora?
          </h2>
          <p className="cfy-section__sub">
            Ajuste os sliders com o volume real do seu restaurante.
          </p>
          <RoiCalculator />
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section className="cfy-section" aria-labelledby="how-heading">
        <div className="cfy-wrap">
          <h2 id="how-heading" className="cfy-section__heading">
            Simples de implementar. Rápido de ver resultado.
          </h2>
          <ol className="cfy-steps">
            <li className="cfy-steps__item">
              <span className="cfy-steps__num">01</span>
              <div>
                <strong className="cfy-steps__title">Você envia o cardápio</strong>
                <p className="cfy-steps__text">
                  Foto, PDF, texto no WhatsApp — qualquer formato. Nossa IA estrutura tudo automaticamente.
                </p>
              </div>
            </li>
            <li className="cfy-steps__item">
              <span className="cfy-steps__num">02</span>
              <div>
                <strong className="cfy-steps__title">Montamos o cardápio digital</strong>
                <p className="cfy-steps__text">
                  Com o nome, cores e identidade do seu restaurante. Ativo em menos de 24 horas.
                </p>
              </div>
            </li>
            <li className="cfy-steps__item">
              <span className="cfy-steps__num">03</span>
              <div>
                <strong className="cfy-steps__title">QR code na mesa, pedido no WhatsApp</strong>
                <p className="cfy-steps__text">
                  O cliente aponta a câmera, monta o pedido e manda direto para a cozinha. Taxa zero no salão.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────── */}
      <section className="cfy-cta-section" aria-labelledby="cta-heading">
        <div className="cfy-wrap cfy-cta-section__inner">
          <h2 id="cta-heading" className="cfy-cta-section__heading">
            Pronto para parar de pagar comissão por clientes que já são seus?
          </h2>
          <a
            href={ctaHref}
            target="_blank"
            rel="noreferrer"
            className="cfy-btn cfy-btn--primary cfy-btn--xl"
          >
            Criar Cardápio Gratuito Agora <ArrowUpRight size={20} aria-hidden="true" />
          </a>
          <p className="cfy-cta-section__note">
            Sem compromisso. Sem cartão. Você vê funcionando antes de pagar qualquer coisa.
          </p>
        </div>
      </section>
    </main>
  );
}
