import { useRef, useState } from "react";
import { cv } from "../data";
import { trackEvent } from "../analytics";
import { RollText } from "./RollText";

interface CvButtonProps {
  variant?: "primary" | "secondary" | "header" | "footer" | "drawer" | "contact";
  showMeta?: boolean;
  showViewLink?: boolean;
  label?: string;
}

type State = "idle" | "loading" | "started" | "error";

/**
 * Baixa o PDF e só informa o que realmente aconteceu:
 * - "Baixando…" enquanto o arquivo é buscado;
 * - "Download iniciado" quando o navegador recebeu o arquivo e o salvamento foi disparado
 *   (o navegador não informa quando o usuário conclui/cancela o salvamento);
 * - mensagem de erro com link alternativo se a busca falhar.
 * Sem JavaScript, o <a download> nativo continua funcionando.
 */
export function CvButton({ variant = "secondary", showMeta = false, showViewLink = false, label = "Baixar currículo" }: CvButtonProps) {
  const [state, setState] = useState<State>("idle");
  const resetTimer = useRef<number>(0);

  if (!cv.available) return null;

  const settle = (next: State) => {
    setState(next);
    window.clearTimeout(resetTimer.current);
    if (next === "started" || next === "error") {
      resetTimer.current = window.setTimeout(() => setState("idle"), 4000);
    }
  };

  const onDownload = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackEvent("cv_download", { variant });
    if (state === "loading") {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    settle("loading");
    try {
      const res = await fetch(cv.url, { cache: "no-cache" });
      if (!res.ok || !(res.headers.get("content-type") ?? "").includes("pdf")) throw new Error(`HTTP ${res.status}`);
      const blob = await res.blob();
      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download = cv.fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(href), 10000);
      settle("started");
    } catch {
      settle("error");
    }
  };

  const status =
    state === "loading"
      ? "Baixando o currículo…"
      : state === "started"
      ? "Download iniciado. Verifique a pasta de downloads."
      : state === "error"
      ? "Não foi possível baixar agora. Use “Visualizar” para abrir o PDF."
      : "";

  const text = state === "loading" ? "Baixando…" : state === "started" ? "Download iniciado" : label;

  return (
    <div className={`cv cv--${variant}`}>
      <div className="cv-row">
        <a
          href={cv.url}
          download={cv.fileName}
          className={`cv-btn cv-btn--${variant} ${state !== "idle" ? `is-${state}` : ""}`}
          onClick={onDownload}
          aria-describedby={showMeta ? "cv-meta" : undefined}
        >
          {variant === "footer" ? <span>{text}</span> : <RollText text={text} />}
          <span className="cv-arrow" aria-hidden="true">↓</span>
        </a>
        {(showViewLink || state === "error") && (
          <a
            href={cv.url}
            target="_blank"
            rel="noopener noreferrer"
            className="cv-view mono"
            onClick={() => trackEvent("cv_view", { variant })}
          >
            Visualizar ↗<span className="sr-only"> (abre em nova aba)</span>
          </a>
        )}
      </div>
      {showMeta && (
        <p id="cv-meta" className="cv-meta mono">
          PDF · {cv.sizeLabel.replace(" · PDF", "")} · atualizado em {cv.updatedAt}
        </p>
      )}
      <span className={`cv-status ${state === "error" ? "is-error" : ""}`} role="status" aria-live="polite">
        {status}
      </span>
    </div>
  );
}
