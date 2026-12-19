import { useState } from "react";
import { Icon } from "./Icon";
import { useI18n } from "../i18n";

interface Props {
  /** Costruisce l'URL/testo da copiare al momento del click (stato corrente). */
  getValue: () => string;
}

/** Copia un link condivisibile con feedback inline. */
export function ShareButton({ getValue }: Props) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(getValue());
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard non disponibile */
    }
  }

  return (
    <button className="btn-ghost share-btn" onClick={copy}>
      <Icon name={copied ? "check" : "copy"} size={15} />
      {copied ? t("share.copied") : t("share.link")}
    </button>
  );
}
