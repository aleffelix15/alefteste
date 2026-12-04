/**
 * Copia texto para a área de transferência e informa o resultado REAL.
 * 1. Clipboard API (contextos seguros: HTTPS / localhost).
 * 2. Fallback com textarea + execCommand("copy") para navegadores sem a API
 *    ou quando a permissão é negada.
 * Retorna false se nenhuma das estratégias funcionou — a interface nunca deve
 * anunciar "copiado" nesse caso.
 */
export async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Permissão negada ou documento sem foco: tenta o fallback.
    }
  }
  return legacyCopy(text);
}

function legacyCopy(text: string): boolean {
  if (typeof document === "undefined") return false;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.className = "clipboard-proxy";
  document.body.appendChild(textarea);
  const previousFocus = document.activeElement as HTMLElement | null;
  textarea.select();
  textarea.setSelectionRange(0, text.length);
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  textarea.remove();
  previousFocus?.focus?.();
  return ok;
}
