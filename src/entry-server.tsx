/**
 * Entrada usada apenas no build (scripts/prerender.mjs) para gerar o HTML
 * estático da página. O navegador recebe o conteúdo já pronto e o React
 * apenas "hidrata" (main.tsx), em vez de montar tudo do zero.
 */
import { renderToString } from "react-dom/server";
import App from "./App";

export function render(): string {
  return renderToString(<App />);
}
