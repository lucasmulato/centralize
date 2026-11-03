import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronUp, Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { waLink } from "@/lib/content";

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const isMenuPage = pathname.startsWith("/menu/");

  // Hide default header on menu storefronts (they have their own)
  if (isMenuPage) return null;

  return (
    <header className={`cfy-header${stuck ? " cfy-header--stuck" : ""}`}>
      <div className="cfy-wrap cfy-header__bar">
        {/* Brand */}
        <Link to="/" className="cfy-brand">
          <span className="cfy-brand__name">CENTRALIZE</span>
          <span className="cfy-brand__tagline">O Co-Gerente PME</span>
        </Link>

        {/* Desktop nav */}
        <nav className="cfy-nav" aria-label="Navegação principal">
          <Link to="/cardapio" search={{ cat: "comidas" }} className="cfy-nav__link">Demo</Link>
          <Link to="/como" className="cfy-nav__link">Como funciona</Link>
          <Link to="/contato" className="cfy-nav__link">Contato</Link>
          <a
            href={waLink("Olá! Quero ativar o CENTRALIZE para o meu negócio.")}
            target="_blank"
            rel="noreferrer"
            className="cfy-btn cfy-btn--primary cfy-btn--sm"
          >
            Começar Agora <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="cfy-nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div id="mobile-nav" className="cfy-mobile-nav">
          <Link to="/cardapio" search={{ cat: "comidas" }} className="cfy-mobile-nav__link">Demo ao Vivo</Link>
          <Link to="/como" className="cfy-mobile-nav__link">Como Funciona</Link>
          <Link to="/contato" className="cfy-mobile-nav__link">Contato</Link>
          <a
            href={waLink("Olá! Quero ativar o CENTRALIZE para o meu negócio.")}
            target="_blank"
            rel="noreferrer"
            className="cfy-btn cfy-btn--primary cfy-mobile-nav__cta"
          >
            Começar Agora <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname.startsWith("/menu/")) return null;

  return (
    <footer className="cfy-footer">
      <div className="cfy-wrap cfy-footer__inner">
        <div>
          <p className="cfy-footer__brand">CENTRALIZE</p>
          <p className="cfy-footer__tagline">O hub de operações e retenção que coloca o lucro de volta no caixa do MEI e PME.</p>
        </div>
        <nav aria-label="Links do rodapé" className="cfy-footer__nav">
          <Link to="/">Início</Link>
          <Link to="/cardapio" search={{ cat: "comidas" }}>Demo</Link>
          <Link to="/como">Como funciona</Link>
          <Link to="/contato">Contato</Link>
        </nav>
        <p className="cfy-footer__copy">
          © {year} CENTRALIZE. Todos os direitos reservados. Desenvolvido por{" "}
          <a
            href="https://lucasmulato.vercel.app"
            target="_blank"
            rel="noreferrer"
            style={{ fontWeight: 600, textDecoration: "underline" }}
          >
            Lucas Mulato
          </a>{" "}
          (
          <a
            href="https://github.com/lucasmulato"
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: "underline" }}
          >
            GitHub
          </a>
          ).
        </p>
      </div>
    </footer>
  );
}

export function ToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      className="cfy-to-top"
      type="button"
      aria-label="Voltar ao topo"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <ChevronUp size={20} aria-hidden="true" />
    </button>
  );
}
