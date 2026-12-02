import { useState } from "react";
import { links, projectsIntro, projects, type ProjectStory } from "../data";
import { trackEvent } from "../analytics";
import { RollText } from "./RollText";

function ProjectCard({ project }: { project: ProjectStory }) {
  const [screenId, setScreenId] = useState(project.screens[0].id);
  const [open, setOpen] = useState(false);
  const screen = project.screens.find((s) => s.id === screenId) ?? project.screens[0];
  const sizes = "(max-width: 900px) calc(100vw - 40px), 760px";
  const srcSet = (ext: string) =>
    screen.hasSmall ? `${screen.base}-640.${ext} 640w, ${screen.base}.${ext} 1200w` : `${screen.base}.${ext} 1200w`;
  const panelId = `case-${project.id}`;

  return (
    <article id={`projeto-${project.id}`} className="project" aria-labelledby={`proj-title-${project.id}`} data-reveal>
      <figure className="project-figure">
        <div className="project-bar mono">
          <span className="project-bar-domain">{project.liveDomainLabel}</span>
          {project.screens.length > 1 && (
            <div className="screen-switch" role="group" aria-label={`Capturas de ${project.name}`}>
              {project.screens.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={s.id === screen.id}
                  className={s.id === screen.id ? "is-active" : ""}
                  onClick={() => setScreenId(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="project-shot">
          <picture key={screen.id}>
            <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
            <source type="image/webp" srcSet={srcSet("webp")} sizes={sizes} />
            <img src={`${screen.base}.webp`} alt={screen.alt} width={1200} height={750} loading="lazy" decoding="async" />
          </picture>
        </div>
        <figcaption className="project-caption mono">{screen.caption}</figcaption>
      </figure>

      <div className="project-body">
        <p className="project-kind mono">
          <span>{project.number}</span> {project.kind}
        </p>
        <h3 id={`proj-title-${project.id}`} className="project-title">
          {project.name}
        </h3>
        <p className="project-tagline">{project.tagline}</p>
        <p className="project-summary">{project.summary}</p>

        <ul className="chips" aria-label={`Tecnologias de ${project.name}`}>
          {project.stack.map((t) => (
            <li key={t} className="chip mono">
              {t}
            </li>
          ))}
        </ul>

        <ul className="project-features">
          {project.verifiedFeatures.slice(0, 3).map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        <button
          type="button"
          className="disclosure mono"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          <span>{open ? "Ocultar detalhes" : "Ver detalhes e limitações"}</span>
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        <div id={panelId} className="case-panel" hidden={!open}>
          <h4 className="mono">Problema</h4>
          <p>{project.caseStudy.problem}</p>
          <h4 className="mono">Solução</h4>
          <p>{project.caseStudy.solution}</p>
          <h4 className="mono">Decisões técnicas</h4>
          <ul>
            {project.caseStudy.technicalDecisions.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
          <h4 className="mono">Limitações</h4>
          <ul>
            {project.honestLimitations.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>

        <div className="project-actions">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
            onClick={() => trackEvent("project_click", { projectId: project.id, target: "live" })}
          >
            <RollText text="Ver demonstração" />
            <span aria-hidden="true">↗</span>
            <span className="sr-only"> de {project.name} (abre em nova aba)</span>
          </a>
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--ghost"
              onClick={() => trackEvent("project_click", { projectId: project.id, target: "repo" })}
            >
              <RollText text="Ver código" />
              <span className="sr-only"> de {project.name} no GitHub (abre em nova aba)</span>
            </a>
          ) : (
            project.repoNote && <span className="project-note mono">{project.repoNote}</span>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectsChapter() {
  return (
    <section className="chapter" id="projetos" aria-labelledby="projects-heading">
      <div className="container">
        <header className="chapter-head" data-reveal>
          <p className="chapter-marker mono">
            <span>{projectsIntro.number}</span> / {projectsIntro.label}
          </p>
          <h2 id="projects-heading" className="chapter-title">
            {projectsIntro.headline}
          </h2>
          <p className="chapter-lead">{projectsIntro.description}</p>
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="link-ed">
            <RollText text={projectsIntro.allProjectsLabel} />
            <span aria-hidden="true"> →</span>
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </header>
        <div className="projects-list">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
