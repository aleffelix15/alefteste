import { useEffect, useState } from "react";
import { footerData, links, site } from "../data";
import { navItems } from "./Header";
import { CvButton } from "./CvButton";

export function Footer() {
  // O HTML é pré-renderizado no build; o ano é confirmado no navegador após a hidratação
  // para nunca exibir um ano desatualizado nem gerar divergência de hidratação.
  const [year, setYear] = useState(footerData.buildYear);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-wordmark" aria-hidden="true">
            ALEF<span>.</span>
          </p>
          <p className="footer-sig">{site.signature}</p>
          <p className="footer-role">
            {footerData.author} · {footerData.role}
          </p>
        </div>
        <nav aria-label="Rodapé">
          <ul className="footer-list">
            {navItems.map((i) => (
              <li key={i.id}>
                <a href={`#${i.id}`}>{i.label}</a>
              </li>
            ))}
            <li>
              <CvButton variant="footer" label="Currículo (PDF)" />
            </li>
          </ul>
        </nav>
        <ul className="footer-list">
          <li>
            <a href={links.github} target="_blank" rel="noopener noreferrer">
              GitHub<span className="sr-only"> (abre em nova aba)</span>
            </a>
          </li>
          <li>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="sr-only"> (abre em nova aba)</span>
            </a>
          </li>
          <li>
            <a href={`mailto:${links.email}`}>{links.email}</a>
          </li>
        </ul>
      </div>
      <div className="container footer-bottom mono">
        <span>
          © {year} {footerData.author}
        </span>
        <a href="#topo">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}
