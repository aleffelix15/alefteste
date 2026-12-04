import fs from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// O tamanho exibido do currículo é lido do arquivo real a cada build/dev,
// para que a interface nunca mostre um valor desatualizado.
const cvBytes = fs.statSync(new URL("./public/curriculo-alef-felix.pdf", import.meta.url)).size;
const cvSizeKb = (cvBytes / 1024).toFixed(1).replace(".", ",");

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  define: {
    __CV_SIZE_KB__: JSON.stringify(cvSizeKb),
  },
  build: {
    target: "es2022",
    cssCodeSplit: true,
    // O build SSR (scripts/prerender.mjs) só gera o HTML estático; não precisa do chunk de vendor.
    rollupOptions: isSsrBuild
      ? {}
      : {
          output: {
            manualChunks: {
              vendor: ["react", "react-dom"],
            },
          },
        },
  },
}));
