import { useRef, useState } from "react";
import { contactData, links } from "../data";
import { trackEvent } from "../analytics";
import { copyText } from "../clipboard";
import { RollText } from "./RollText";
import { CvButton } from "./CvButton";

type CopyState = "idle" | "copied" | "failed";

export function ContactChapter() {
  const [copy, setCopy] = useState<CopyState>("idle");
  const timer = useRef<number>(0);

  const onCopy = async () => {
    trackEvent("email_copy", { channel: "contact_section" });
    const ok = await copyText(links.email);
    setCopy(ok ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopy("idle"), 4000);
  };

  return (
    <section className="chapter chapter--ink" id="contato" aria-labelledby="contact-heading">
      <div className="container contact-grid">
        <header data-reveal>
          <p className="chapter-marker mono">
            <span>{contactData.number}</span> / {contactData.label}
          </p>
          <h2 id="contact-heading" className="contact-title">
            {contactData.headline}
          </h2>
          <p className="chapter-lead">{contactData.text}</p>
        </header>

        <div className="contact-panel" data-reveal>
          <p className="mono contact-label">E-mail</p>
          <p className="contact-email">{links.email}</p>
          <div className="contact-row">
            <button type="button" className="btn btn--light" onClick={onCopy}>
              <RollText text="Copiar e-mail" />
            </button>
            <a href={`mailto:${links.email}`} className="btn btn--outline-light">
              <RollText text="Abrir no e-mail" />
            </a>
          </div>
          <p className={`copy-status mono ${copy === "failed" ? "is-error" : ""}`} role="status" aria-live="polite">
            {copy === "copied" && "E-mail copiado para a área de transferência."}
            {copy === "failed" && `Não foi possível copiar automaticamente. Selecione e copie: ${links.email}`}
          </p>

          <ul className="contact-links">
            <li>
              <a href={links.whatsapp} target="_blank" rel="noopener noreferrer">
                <RollText text="WhatsApp" />
                <span aria-hidden="true">↗</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
            <li>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
                <RollText text="LinkedIn" />
                <span aria-hidden="true">↗</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
            <li>
              <a href={links.github} target="_blank" rel="noopener noreferrer">
                <RollText text="GitHub" />
                <span aria-hidden="true">↗</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </li>
          </ul>

          <CvButton variant="contact" label="Currículo em PDF" showMeta showViewLink />
        </div>
      </div>
    </section>
  );
}
