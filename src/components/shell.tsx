import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronUp, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { CATEGORIES } from "@/lib/content";

const LINKS = [
  { to: "/", label: "Início", exact: true },
  { to: "/galeria", label: "Galeria", exact: false },
  { to: "/como", label: "Sobre", exact: false },
  { to: "/contato", label: "Contato", exact: false },
] as const;

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const onMenu = pathname.startsWith("/cardapio");

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className={stuck ? "site-header is-stuck" : "site-header"}>
      <div className="wrap header-bar">
        <Link to="/" className="brand">
          Carda<span>pify</span>
          <small>Cardápio digital</small>
        </Link>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr">{open ? "Fechar menu" : "Abrir menu"}</span>
        </button>
        <nav aria-label="Principal">
          <ul id="site-nav" className={open ? "nav-list open" : "nav-list"}>
            <li>
              <Link to="/" activeOptions={{ exact: true }} activeProps={{ className: "is-active" }}>
                Início
              </Link>
            </li>
            <li className={onMenu ? "has-sub is-active" : "has-sub"}>
              <Link to="/cardapio" search={{ cat: "comidas" }} activeProps={{ className: "is-active" }}>
                Menu
              </Link>
              <div className="sub">
                {CATEGORIES.map((cat) => (
                  <Link key={cat.id} to="/cardapio" search={{ cat: cat.id }}>
                    {cat.label}
                  </Link>
                ))}
              </div>
            </li>
            {LINKS.slice(1).map((item) => (
              <li key={item.to}>
                <Link to={item.to} activeOptions={{ exact: item.exact }} activeProps={{ className: "is-active" }}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p>
          <strong>CARDAPIFY</strong> © {year}. Cardápios digitais para restaurantes.{" "}
          <Link to="/contato">Fale comigo</Link>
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
    <button className="to-top" type="button" aria-label="Voltar ao topo" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <ChevronUp aria-hidden="true" />
    </button>
  );
}
