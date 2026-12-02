import { footerData, links, site } from "../data";
import { navItems } from "./Header";
import { CvButton } from "./CvButton";

export function Footer() {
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
        <span>{footerData.copyright}</span>
        <a href="#topo">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}
