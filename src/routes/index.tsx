import { createFileRoute } from "@tanstack/react-router";
import type { MouseEvent } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Link2,
  MessageCircle,
  TrendingUp,
} from "lucide-react";
import { WA_HERO, WA_OFERTA, WA_DIAGNOSTICO } from "@/lib/content";
import { PhoneMockup } from "@/components/landing/PhoneMockup";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "CENTRALIZE — Sua presença digital em um só lugar, mais clientes no WhatsApp" },
      {
        name: "description",
        content:
          "Centralize cardápio ou catálogo, links e contatos em uma página rápida e profissional. Compartilhe no Instagram, no Google e no WhatsApp e transforme visitantes em clientes.",
      },
      { property: "og:title", content: "CENTRALIZE — Mais clientes no WhatsApp" },
      {
        property: "og:description",
        content:
          "Uma página rápida, profissional e feita para o celular. Tudo do seu negócio em um só lugar, pronto para vender no WhatsApp.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
});

const outcomes = [
  {
    icon: Link2,
    title: "Zero links espalhados",
    text: "Cardápio ou catálogo, contatos e redes sociais organizados em uma página rápida e bonita no celular.",
  },
  {
    icon: MessageCircle,
    title: "Atendimento mais rápido no WhatsApp",
    text: "Quem chegar tira dúvidas e pede direto na conversa. Nada de orçamento perdido no caminho.",
  },
  {
    icon: TrendingUp,
    title: "Estrutura pronta para crescer",
    text: "Chamadas claras para ação e tudo no lugar certo para captar e converter novos clientes.",
  },
];

const steps = [
  {
    title: "Você me envia o que vende",
    text: "Pode ser foto, lista de preços ou uma mensagem no WhatsApp. Eu entendo o que seu negócio precisa.",
  },
  {
    title: "Eu monto e publico sua página",
    text: "Rápida, bonita no celular, com cardápio ou catálogo, contatos e botão de WhatsApp.",
  },
  {
    title: "Você compartilha e recebe no WhatsApp",
    text: "Coloque o link no Instagram, no Google e no WhatsApp. Quem chegar, fala com você na hora.",
  },
];

function goToOffer(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  document.getElementById("implantacao-express")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

function Home() {
  return (
    <main className="cfy-landing">
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section className="cfy-hero" aria-labelledby="hero-heading">
        <div className="cfy-wrap cfy-hero__inner">
          <div className="cfy-hero__copy">
            <span className="cfy-badge inline-flex items-center gap-1.5">
              <Sparkles size={12} className="text-[var(--cfy-emerald)]" />
              Feito para MEIs e pequenos negócios
            </span>
            <h1 id="hero-heading" className="cfy-hero__heading">
              Centralize sua presença digital e transforme{" "}
              <span className="cfy-hero__accent">mais visitantes em clientes no WhatsApp.</span>
            </h1>
            <p className="cfy-hero__sub">
              Cardápio ou catálogo, links, contatos e perguntas em uma página rápida, profissional e
              feita para o celular. Pronta para compartilhar no Instagram, no Google e no WhatsApp —
              sem complicação.
            </p>
            <div className="cfy-hero__actions">
              <a
                href={WA_HERO}
                target="_blank"
                rel="noopener noreferrer"
                className="cfy-btn cfy-btn--primary cfy-btn--lg"
              >
                Quero mais clientes no WhatsApp <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <a
                href="#implantacao-express"
                onClick={goToOffer}
                className="cfy-btn cfy-btn--ghost cfy-btn--lg"
              >
                Como começar <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <div className="cfy-hero__proof flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--cfy-ink-subtle)] pt-2">
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 size={13} className="text-[var(--cfy-emerald)]" /> Sem planos confusos
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 size={13} className="text-[var(--cfy-emerald)]" /> Pronto para o celular
              </span>
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 size={13} className="text-[var(--cfy-emerald)]" /> Fale direto no WhatsApp
              </span>
            </div>
          </div>
          <div className="cfy-hero__visual" aria-hidden="true">
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* ── PROOF BAR ─────────────────────────────────────────── */}
      <div className="cfy-proof-bar">
        <div className="cfy-wrap cfy-proof-bar__inner">
          <span>🔗 <strong>Um link para tudo</strong></span>
          <span className="cfy-proof-bar__sep" aria-hidden="true">·</span>
          <span>📱 Cardápio ou catálogo no celular</span>
          <span className="cfy-proof-bar__sep" aria-hidden="true">·</span>
          <span>💬 Contato direto no WhatsApp</span>
          <span className="cfy-proof-bar__sep" aria-hidden="true">·</span>
          <span>🏪 Para MEIs, comércios e serviços locais</span>
        </div>
      </div>

      {/* ── IMPLANTAÇÃO EXPRESS / OFERTA DE ENTRADA ───────────── */}
      <section
        className="cfy-section cfy-offer"
        id="implantacao-express"
        aria-labelledby="offer-heading"
      >
        <div className="cfy-wrap">
          <div className="cfy-offer__head">
            <span className="cfy-badge">Implantação Express · Comece Agora</span>
            <h2 id="offer-heading" className="cfy-section__heading">
              Sua página pronta para vender, sem complicação.
            </h2>
            <p className="cfy-section__sub">
              Eu monto, organizo e publico tudo para você. Comece só com a página pronta ou conte com
              apoio contínuo para gerar e converter novos contatos. Nada de tabelas de planos, nada de
              configuração difícil.
            </p>
            <div className="cfy-offer__price">
              <span className="cfy-offer__price-label">
                Implantação Express a partir de{" "}
              </span>
              <strong className="cfy-offer__price-value">R$ 97</strong>{" "}
              <span className="cfy-offer__price-note">
                Página pronta para o seu negócio. Apoio contínuo de captação e crescimento é combinado
                direto no WhatsApp.
              </span>
            </div>
          </div>

          <div className="cfy-offer__grid">
            {outcomes.map(({ icon: Icon, title, text }) => (
              <article className="cfy-offer__card" key={title}>
                <span className="cfy-offer__icon">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="cfy-offer__title">{title}</h3>
                <p className="cfy-offer__text">{text}</p>
              </article>
            ))}
          </div>

          <div className="cfy-offer__actions">
            <a
              href={WA_OFERTA}
              target="_blank"
              rel="noopener noreferrer"
              className="cfy-btn cfy-btn--primary cfy-btn--lg"
            >
              Quero montar meu Centralize <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              href={WA_DIAGNOSTICO}
              target="_blank"
              rel="noopener noreferrer"
              className="cfy-btn cfy-btn--ghost cfy-btn--lg"
            >
              Pedir diagnóstico rápido <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* ── COMO FUNCIONA ─────────────────────────────────────── */}
      <section
        className="cfy-section cfy-section--alt"
        id="como-funciona"
        aria-labelledby="how-heading"
      >
        <div className="cfy-wrap">
          <h2 id="how-heading" className="cfy-section__heading">
            Simples de começar. Rápido de ver resultado.
          </h2>
          <p className="cfy-section__sub">Três passos, sem enrolação e sem planos confusos.</p>
          <ol className="cfy-steps">
            {steps.map((step, index) => (
              <li className="cfy-steps__item" key={step.title}>
                <span className="cfy-steps__num">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <strong className="cfy-steps__title">{step.title}</strong>
                  <p className="cfy-steps__text">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────── */}
      <section className="cfy-cta-section" aria-labelledby="cta-heading">
        <div className="cfy-wrap cfy-cta-section__inner">
          <h2 id="cta-heading" className="cfy-cta-section__heading">
            Pronto para organizar seu negócio e vender mais pelo WhatsApp?
          </h2>
          <a
            href={WA_OFERTA}
            target="_blank"
            rel="noopener noreferrer"
            className="cfy-btn cfy-btn--primary cfy-btn--xl"
          >
            Quero montar meu Centralize <ArrowUpRight size={20} aria-hidden="true" />
          </a>
          <p className="cfy-cta-section__note">Sem contrato, sem complicação. Fale comigo agora.</p>
        </div>
      </section>
    </main>
  );
}
