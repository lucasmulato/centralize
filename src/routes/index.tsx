import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { waLink } from "@/lib/content";
import { ValueProps } from "@/components/landing/ValueProps";
import { RoiCalculator } from "@/components/landing/RoiCalculator";
import { PhoneMockup } from "@/components/landing/PhoneMockup";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "CENTRALIZE — O Co-Gerente Digital & Hub All-in-One para PMEs" },
      {
        name: "description",
        content:
          "Descubra quanto dinheiro seu negócio deixa na mesa todo mês por falta de retenção. O hub de operações e vendas para MEIs e pequenas empresas com arquitetura determinística.",
      },
      { property: "og:title", content: "CENTRALIZE — O Co-Gerente Digital para PMEs" },
      {
        property: "og:description",
        content:
          "Zero atrito, visual minimalista e retenção ativa. Recupere clientes sumidos e centralize sua operação com 1 clique.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
});

function Home() {
  const ctaHref = waLink("Olá! Gostaria de ativar o CENTRALIZE como co-gerente do meu negócio.");

  return (
    <main className="cfy-landing">
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="cfy-hero" aria-labelledby="hero-heading">
        <div className="cfy-wrap cfy-hero__inner">
          <div className="cfy-hero__copy">
            <span className="cfy-badge inline-flex items-center gap-1.5">
              <Sparkles size={12} className="text-[#0F5132]" />
              Hub All-in-One &amp; Co-Gerente PME
            </span>
            <h1 id="hero-heading" className="cfy-hero__heading">
              Pare de perder clientes que{" "}
              <span className="cfy-hero__accent">já conhecem</span> seu negócio.
            </h1>
            <p className="cfy-hero__sub">
              O <strong>CENTRALIZE</strong> é o co-gerente digital para MEIs e pequenas empresas
              (alimentação, beleza, serviços e oficinas). Alertas determinísticos de clientes sumidos,
              confirmações de Pix e disparos de reativação em 1 clique no WhatsApp.
            </p>
            <div className="cfy-hero__actions">
              <a
                href={ctaHref}
                target="_blank"
                rel="noreferrer"
                className="cfy-btn cfy-btn--primary cfy-btn--lg"
              >
                Ativar Meu Co-Gerente <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a href="#calculadora" className="cfy-btn cfy-btn--ghost cfy-btn--lg">
                Calcular Vendas Perdidas <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="cfy-hero__proof flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500 pt-2">
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 size={13} className="text-[#0F5132]" /> R$ 89/mês fixos
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 size={13} className="text-[#0F5132]" /> Custo de API ZERO
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 size={13} className="text-[#0F5132]" /> Mobile-First 320px+
              </span>
            </div>
          </div>
          <div className="cfy-hero__visual" aria-hidden="true">
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF BAR ─────────────────────────────────── */}
      <div className="cfy-proof-bar">
        <div className="cfy-wrap cfy-proof-bar__inner">
          <span>⚡ <strong>JARVIS Determinístico:</strong> SQL triggers &amp; webhooks sem custo de IA</span>
          <span className="cfy-proof-bar__sep" aria-hidden="true">·</span>
          <span>🚨 Alertas de sumidos após 30 dias</span>
          <span className="cfy-proof-bar__sep" aria-hidden="true">·</span>
          <span>💬 Reativação em 1 clique no WhatsApp</span>
          <span className="cfy-proof-bar__sep" aria-hidden="true">·</span>
          <span>🏢 Alimentação · Estética · Serviços · Oficinas</span>
        </div>
      </div>

      {/* ── MODULE A: PITCH HOOK / CALCULADORA DE VENDAS PERDIDAS ── */}
      <RoiCalculator />

      {/* ── VALUE PROPS ──────────────────────────────────────── */}
      <section className="cfy-section" aria-labelledby="value-heading">
        <div className="cfy-wrap">
          <h2 id="value-heading" className="cfy-section__heading">
            Filosofia Core: Anti-SaaS Slop
          </h2>
          <p className="cfy-section__sub">
            Sem telas poluídas, sem 50 abas de configuração e sem cobranças imprevisíveis de tokens.
            Tudo o que uma PME precisa para vender e reter clientes todo dia.
          </p>
          <ValueProps />
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section className="cfy-section cfy-section--alt" aria-labelledby="how-heading">
        <div className="cfy-wrap">
          <h2 id="how-heading" className="cfy-section__heading">
            Simples de operar. Resultado no mesmo mês.
          </h2>
          <ol className="cfy-steps">
            <li className="cfy-steps__item">
              <span className="cfy-steps__num">01</span>
              <div>
                <strong className="cfy-steps__title">Conexão em 5 minutos</strong>
                <p className="cfy-steps__text">
                  Cadastro ágil do seu estabelecimento e equipe. Conecte sua chave Pix e agenda sem atrito.
                </p>
              </div>
            </li>
            <li className="cfy-steps__item">
              <span className="cfy-steps__num">02</span>
              <div>
                <strong className="cfy-steps__title">O Co-Gerente assume o monitoramento</strong>
                <p className="cfy-steps__text">
                  Triggers determinísticos mapeiam quem está há mais de 30 dias sem comprar ou agendar novo serviço.
                </p>
              </div>
            </li>
            <li className="cfy-steps__item">
              <span className="cfy-steps__num">03</span>
              <div>
                <strong className="cfy-steps__title">Disparo em 1 clique no WhatsApp</strong>
                <p className="cfy-steps__text">
                  Abra o feed diário e envie mensagens prontas personalizadas. O cliente volta e o Pix entra no caixa.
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
            Pronto para resgatar a receita que seu negócio está perdendo?
          </h2>
          <a
            href={ctaHref}
            target="_blank"
            rel="noreferrer"
            className="cfy-btn cfy-btn--primary cfy-btn--xl"
          >
            Ativar CENTRALIZE Agora <ArrowUpRight size={20} aria-hidden="true" />
          </a>
          <p className="cfy-cta-section__note">
            Plano Essencial por R$ 89/mês. Zero taxas de comissão. Sem cartão prévio.
          </p>
        </div>
      </section>
    </main>
  );
}
