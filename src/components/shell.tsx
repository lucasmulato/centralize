import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronUp, Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { WA_HERO } from "@/lib/content";
import { ThemeToggle } from "@/components/theme-toggle";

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
          <span className="cfy-brand__tagline">Sua presença digital em um só lugar</span>
        </Link>

        {/* Desktop nav */}
        <nav className="cfy-nav" aria-label="Navegação principal">
          <Link to="/" hash="como-funciona" className="cfy-nav__link">Como funciona</Link>
          <Link to="/contato" className="cfy-nav__link">Contato</Link>
          <a
            href={WA_HERO}
            target="_blank"
            rel="noopener noreferrer"
            className="cfy-btn cfy-btn--primary cfy-btn--sm"
          >
            Comece agora <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </nav>

        {/* Theme toggle */}
        <ThemeToggle />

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
          <Link to="/" hash="como-funciona" className="cfy-mobile-nav__link">Como funciona</Link>
          <Link to="/contato" className="cfy-mobile-nav__link">Contato</Link>
          <a
            href={WA_HERO}
            target="_blank"
            rel="noopener noreferrer"
            className="cfy-btn cfy-btn--primary cfy-mobile-nav__cta"
          >
            Comece agora <ArrowUpRight size={16} aria-hidden="true" />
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
          <p className="cfy-footer__tagline">
            Uma página rápida e profissional para MEIs e pequenos negócios venderem mais no WhatsApp.
          </p>
        </div>
        <nav aria-label="Links do rodapé" className="cfy-footer__nav">
          <Link to="/">Início</Link>
          <Link to="/" hash="como-funciona">Como funciona</Link>
          <Link to="/contato">Contato</Link>
        </nav>
        <p className="cfy-footer__copy">
          © {year} CENTRALIZE. Todos os direitos reservados. Desenvolvido por{" "}
          <a
            href="https://lucasmulato.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontWeight: 600, textDecoration: "underline" }}
          >
            Lucas Mulato
          </a>{" "}
          (
          <a
            href="https://github.com/lucasmulato"
            target="_blank"
            rel="noopener noreferrer"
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
