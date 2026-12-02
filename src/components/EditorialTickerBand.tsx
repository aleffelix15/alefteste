import { useState } from "react";

const phrases = [
  "Engenharia de Software",
  "Interfaces com intenção",
  "VERSO · e-commerce demonstrativo",
  "DECODE · narrativa educativa",
  "NUDEMO · conceito 3D",
  "Digital by perspective",
];

export function EditorialTickerBand() {
  const [paused, setPaused] = useState(false);
  return (
    <div className={`ticker ${paused ? "is-paused" : ""}`} role="region" aria-label="Faixa editorial">
      <div className="ticker-viewport" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((g) => (
            <div className="ticker-group" key={g}>
              {phrases.map((t) => (
                <span key={t} className="ticker-item">
                  {t}
                  <i className="ticker-sep">/</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="sr-only">{phrases.join(". ")}.</p>
      <button type="button" className="ticker-btn mono" aria-pressed={paused} onClick={() => setPaused((p) => !p)}>
        {paused ? "Retomar" : "Pausar"}
        <span className="sr-only"> movimento da faixa</span>
      </button>
    </div>
  );
}
