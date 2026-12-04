import { useState } from "react";
import { techCategories, techChapterData, techIndexData, techTiers, type TechTier } from "../data";

export function TechChapter() {
  const [tier, setTier] = useState<"ALL" | TechTier>("frequent");
  const items = techIndexData.filter((t) => tier === "ALL" || t.tier === tier);

  return (
    <section className="chapter" id="tecnologias" aria-labelledby="tech-heading">
      <div className="container">
        <header className="chapter-head" data-reveal>
          <p className="chapter-marker mono">
            <span>{techChapterData.number}</span> / {techChapterData.label}
          </p>
          <h2 id="tech-heading" className="chapter-title">
            {techChapterData.headline}
          </h2>
          <p className="chapter-lead">{techChapterData.subtitle}</p>
        </header>

        <div className="tier-bar" role="group" aria-label="Filtrar tecnologias">
          {techTiers.map((t) => {
            const count = t.id === "ALL" ? techIndexData.length : techIndexData.filter((i) => i.tier === t.id).length;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={tier === t.id}
                className={`tier-btn mono ${tier === t.id ? "is-active" : ""}`}
                onClick={() => setTier(t.id)}
              >
                {t.label} <span className="tier-count">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="tech-groups">
          {techCategories.map((cat) => {
            const inCat = items.filter((i) => i.category === cat.id);
            if (!inCat.length) return null;
            return (
              <section key={cat.id} className="tech-group" aria-labelledby={`tech-cat-${cat.id}`}>
                <div className="tech-group-head">
                  <p className="mono tech-group-num">{cat.number}</p>
                  <h3 id={`tech-cat-${cat.id}`}>{cat.title}</h3>
                  <p>{cat.description}</p>
                </div>
                <ul className="tech-list">
                  {inCat.map((i) => (
                    <li key={i.name} className="tech-item">
                      <span className="tech-name">{i.name}</span>
                      <span className="tech-role">{i.role}</span>
                      <span className="tech-used mono">{i.usedIn}</span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <details className="repos">
          <summary className="mono">Onde estão os projetos</summary>
          <ul>
            {techChapterData.repos.map((r) => (
              <li key={r.name}>
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="mono">
                  {r.name} ↗<span className="sr-only"> (abre em nova aba)</span>
                </a>
                <span>{r.focus}</span>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
