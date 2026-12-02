import { useEffect, useRef, useState } from "react";
import { links, site } from "../data";
import { RollText } from "./RollText";
import { MonogramLogo } from "./MonogramLogo";
import { CvButton } from "./CvButton";

export const navItems = [
  { id: "abertura", label: "Início" },
  { id: "projetos", label: "Projetos" },
  { id: "sobre", label: "Sobre" },
  { id: "tecnologias", label: "Tecnologias" },
  { id: "contato", label: "Contato" },
];

export function Header() {
  const [activeSection, setActiveSection] = useState("abertura");
  const [menuOpen, setMenuOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Seção ativa
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Header compacto após rolar
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu mobile: trava de rolagem, foco, Esc e focus trap
  useEffect(() => {
    const root = document.documentElement;
    if (!menuOpen) {
      root.classList.remove("menu-open");
      return;
    }
    root.classList.add("menu-open");
    const drawer = drawerRef.current;
    requestAnimationFrame(() => drawer?.querySelector<HTMLElement>("a, button")?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMenuOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !drawer || !toggleRef.current) return;
      const focusables = [toggleRef.current, ...Array.from(drawer.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"))];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement as HTMLElement | null;
      const inside = current ? focusables.includes(current) : false;
      if (e.shiftKey && (current === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (current === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1024) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      root.classList.remove("menu-open");
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  // `inert` remove o drawer fechado da navegação por teclado e de leitores de tela.
  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    if (menuOpen) drawer.removeAttribute("inert");
    else drawer.setAttribute("inert", "");
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${compact ? "is-compact" : ""} ${menuOpen ? "is-menu-open" : ""}`} id="topo">
      <div className="container header-inner">
        <a href="#abertura" className="brand-link" aria-label="ALEF. Digital by perspective. — Álef Felix Teixeira, voltar ao início">
          <MonogramLogo />
          <span className="brand-tagline mono" aria-hidden="true">
            {site.signature}
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          <ul className="nav-list">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${isActive ? "is-active" : ""}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setActiveSection(item.id)}
                  >
                    <RollText text={item.label} />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-right">
          <CvButton variant="header" label="Currículo" />
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle mono"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? "Fechar" : "Menu"}</span>
            <span className="sr-only"> navegação</span>
            <span className={`menu-toggle-lines ${menuOpen ? "is-open" : ""}`} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        ref={drawerRef}
        className={`mobile-drawer ${menuOpen ? "is-open" : ""}`}
      >
        <nav className="container mobile-drawer-inner" aria-label="Navegação móvel">
          <ul className="mobile-nav-list">
            {navItems.map((item, idx) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`mobile-nav-link ${activeSection === item.id ? "is-active" : ""}`}
                  aria-current={activeSection === item.id ? "location" : undefined}
                  onClick={() => {
                    setActiveSection(item.id);
                    closeMenu();
                  }}
                >
                  <span className="mono mobile-nav-index" aria-hidden="true">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="mobile-nav-title">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mobile-drawer-meta">
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="drawer-link mono">
              GitHub ↗<span className="sr-only"> (abre em nova aba)</span>
            </a>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="drawer-link mono">
              LinkedIn ↗<span className="sr-only"> (abre em nova aba)</span>
            </a>
            <CvButton variant="drawer" label="Baixar currículo" showViewLink />
          </div>
          <p className="mobile-drawer-signature">{site.signature}</p>
        </nav>
      </div>
    </header>
  );
}
