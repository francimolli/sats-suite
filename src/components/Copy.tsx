import { useState } from "react";
import { Icon } from "./Icon";

interface Props {
  /** Valore completo copiato negli appunti (mai troncato). */
  value: string;
  /** Testo mostrato (può essere troncato con primi/ultimi caratteri). */
  display?: string;
  className?: string;
  title?: string;
}

/** Mostra un dato critico in monospace con copia immediata e feedback inline. */
export function Copy({ value, display, className, title }: Props) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      /* clipboard non disponibile */
    }
  }

  return (
    <button
      type="button"
      className={`copy ${copied ? "copied" : ""} ${className ?? ""}`}
      onClick={copy}
      title={title ?? value}
      aria-label={copied ? "Copiato" : `Copia ${value}`}
    >
      <span className="copy-val">{display ?? value}</span>
      <Icon name={copied ? "check" : "copy"} size={13} />
      {copied && <span className="copy-flag">COPIATO</span>}
    </button>
  );
}
