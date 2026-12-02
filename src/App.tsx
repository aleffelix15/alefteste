import { useEffect } from "react";
import { Header } from "./components/Header";
import { OpeningSection } from "./components/OpeningSection";
import { EditorialTickerBand } from "./components/EditorialTickerBand";
import { ProjectsChapter } from "./components/ProjectsChapter";
import { AboutChapter } from "./components/AboutChapter";
import { TechChapter } from "./components/TechChapter";
import { ContactChapter } from "./components/ContactChapter";
import { Footer } from "./components/Footer";
import { initPortfolioMotion } from "./motion";

export default function App() {
  useEffect(() => initPortfolioMotion(), []);

  return (
    <>
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo principal
      </a>
      {/* Anel editorial: enriquecimento visual que acompanha o cursor nativo (nunca o substitui). */}
      <div className="cursor-ring" data-cursor-ring aria-hidden="true">
        <span className="cursor-ring-label mono" data-cursor-label-text />
      </div>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <OpeningSection />
        <EditorialTickerBand />
        <ProjectsChapter />
        <AboutChapter />
        <TechChapter />
        <ContactChapter />
      </main>
      <Footer />
    </>
  );
}
