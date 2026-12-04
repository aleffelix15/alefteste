import { heroData, site } from "../data";
import { RollText } from "./RollText";
import { CvButton } from "./CvButton";

export function OpeningSection() {
  const p = heroData.portraitImage;
  return (
    <section className="hero" id="abertura" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker mono">
            <span className="status-dot" aria-hidden="true" />
            {heroData.statusBadge}
          </p>

          <h1 id="hero-title" className="hero-title">
            <span className="hero-title-line">Building ideas</span>
            <span className="hero-title-line">
              into <em>digital</em>
            </span>
            <span className="hero-title-line">experiences.</span>
          </h1>

          <p className="hero-presentation">{heroData.presentation}</p>

          <div className="hero-actions">
            <a href="#projetos" className="btn btn--primary">
              <RollText text={heroData.ctaPrimary} />
              <span aria-hidden="true">↓</span>
            </a>
            <CvButton variant="secondary" label={heroData.ctaSecondary} />
          </div>

          <dl className="hero-facts">
            {heroData.facts.map((f) => (
              <div key={f.label} className="hero-fact">
                <dt className="mono">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="hero-figure">
          <div className="hero-portrait">
            <picture>
              <source
                type="image/avif"
                srcSet={`${p.base640}.avif 640w, ${p.base}.avif 720w`}
                sizes="(max-width: 900px) 78vw, 440px"
              />
              <source
                type="image/webp"
                srcSet={`${p.base640}.webp 640w, ${p.base}.webp 720w`}
                sizes="(max-width: 900px) 78vw, 440px"
              />
              <img
                src={`${p.base}.webp`}
                alt={p.alt}
                width={720}
                height={900}
                {...{ fetchpriority: "high" }}
                decoding="async"
              />
            </picture>
          </div>

          <div className="float-card float-card--sig" aria-hidden="true">
            <span className="mono">Assinatura</span>
            <strong>{site.signature}</strong>
          </div>
          <div className="float-card float-card--stack" aria-hidden="true">
            <span className="mono">Formação</span>
            <strong>Engenharia de Software</strong>
          </div>
          <figcaption className="hero-caption mono">{p.caption} · 2026</figcaption>
        </figure>
      </div>
    </section>
  );
}
