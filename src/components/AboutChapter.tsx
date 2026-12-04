import { aboutData } from "../data";
import { RollText } from "./RollText";

export function AboutChapter() {
  const p = aboutData.portrait;
  return (
    <section className="chapter chapter--stone" id="sobre" aria-labelledby="about-heading">
      <div className="container about-grid">
        <figure className="about-figure" data-reveal>
          <picture>
            <source type="image/avif" srcSet={`${p.base640}.avif 640w, ${p.base}.avif 720w`} sizes="(max-width: 900px) 70vw, 380px" />
            <source type="image/webp" srcSet={`${p.base640}.webp 640w, ${p.base}.webp 720w`} sizes="(max-width: 900px) 70vw, 380px" />
            <img src={`${p.base}.webp`} alt={p.alt} width={720} height={900} loading="lazy" decoding="async" />
          </picture>
          <figcaption className="mono">{p.caption}</figcaption>
        </figure>

        <div className="about-text" data-reveal>
          <p className="chapter-marker mono">
            <span>{aboutData.number}</span> / {aboutData.label}
          </p>
          <h2 id="about-heading" className="chapter-title">
            {aboutData.headline}
          </h2>
          {aboutData.paragraphs.map((t) => (
            <p key={t} className="about-p">
              {t}
            </p>
          ))}
          <dl className="about-edu">
            <dt className="mono">{aboutData.education.label}</dt>
            <dd>
              {aboutData.education.value} <span className="mono">· {aboutData.education.detail}</span>
            </dd>
          </dl>

          <h3 className="mono about-process-title">Como trabalho</h3>
          <ol className="process">
            {aboutData.processSteps.map((s) => (
              <li key={s.number} className="process-step">
                <span className="mono process-num">{s.number}</span>
                <div>
                  <h4>{s.title}</h4>
                  <p>{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <a href="#tecnologias" className="link-ed">
            <RollText text="Ver tecnologias" />
            <span aria-hidden="true"> →</span>
          </a>
        </div>
      </div>
    </section>
  );
}
