/**
 * Camada de movimento do ALEF.
 *
 * - Revelações no scroll com IntersectionObserver (dispara uma vez por elemento).
 * - Cursor editorial: um anel ADICIONAL ao cursor do sistema, apenas em
 *   ponteiros finos com hover e sem prefers-reduced-motion. O cursor nativo
 *   nunca é escondido.
 * - Nada aqui usa atributos `style` em HTML: posições dinâmicas são escritas
 *   via CSSOM (element.style.setProperty), que não é bloqueado pela CSP
 *   `style-src 'self'` — verificado no navegador (docs/PRE_LAUNCH_AUDIT.md §5).
 */

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const hasFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function initCursor(): () => void {
  if (!hasFinePointer() || prefersReducedMotion()) return () => {};
  const cursor = document.querySelector<HTMLElement>("[data-cursor-ring]");
  const label = document.querySelector<HTMLElement>("[data-cursor-label-text]");
  if (!cursor) return () => {};

  let frame = 0;
  let x = -100;
  let y = -100;

  const onMove = (e: PointerEvent) => {
    x = e.clientX;
    y = e.clientY;
    cursor.classList.add("is-active");

    const target = e.target as Element | null;
    const labelled = target?.closest<HTMLElement>("[data-cursor-label]");
    const interactive = target?.closest("a, button, summary, [role='button']");
    if (labelled && label) {
      label.textContent = labelled.dataset.cursorLabel ?? "";
      cursor.classList.add("has-label");
      cursor.classList.remove("is-hover");
    } else {
      cursor.classList.remove("has-label");
      cursor.classList.toggle("is-hover", Boolean(interactive));
    }

    if (!frame) {
      frame = requestAnimationFrame(() => {
        frame = 0;
        cursor.style.setProperty("--cx", `${x}px`);
        cursor.style.setProperty("--cy", `${y}px`);
      });
    }
  };
  const onLeave = () => cursor.classList.remove("is-active", "has-label", "is-hover");

  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("pointermove", onMove);
    document.documentElement.removeEventListener("pointerleave", onLeave);
  };
}

function initReveals(): () => void {
  const root = document.documentElement;
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
  if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
    items.forEach((el) => el.classList.add("is-visible"));
    return () => {};
  }

  root.classList.add("motion-ready");
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  items.forEach((el) => observer.observe(el));

  // Rede de segurança: nada pode ficar invisível (ex.: âncora direta, impressão).
  const safety = window.setTimeout(() => items.forEach((el) => el.classList.add("is-visible")), 2500);
  return () => {
    observer.disconnect();
    window.clearTimeout(safety);
  };
}

export function initPortfolioMotion(): () => void {
  if (typeof window === "undefined") return () => {};
  const cleanups = [initReveals(), initCursor()];
  return () => cleanups.forEach((fn) => fn());
}
