interface Props {
  text: string;
}

/** Piccolo "?" con bolla esplicativa, per spiegare termini ai principianti. */
export function Help({ text }: Props) {
  return (
    <span className="help" tabIndex={0} role="button" aria-label="Spiegazione">
      ?<span className="bubble">{text}</span>
    </span>
  );
}
