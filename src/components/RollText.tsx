interface RollTextProps {
  text: string;
}

/**
 * Microinteração de texto que "rola" no hover.
 * A primeira linha é o texto real (lido por leitores de tela);
 * a segunda é apenas a cópia visual, oculta da árvore de acessibilidade.
 */
export function RollText({ text }: RollTextProps) {
  return (
    <span className="roll">
      <span className="roll-line">{text}</span>
      <span className="roll-line roll-line--clone" aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
