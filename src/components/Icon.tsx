/* Set di icone disegnate, stroke 1.6 uniforme, currentColor.
   Sostituisce le emoji come sistema iconografico. */

export type IconName =
  | "wallet"
  | "history"
  | "scroll"
  | "shield"
  | "academy"
  | "book"
  | "compass"
  | "lightbulb"
  | "copy"
  | "check"
  | "refresh"
  | "arrow-right";

const PATHS: Record<IconName, JSX.Element> = {
  wallet: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M3 9h13a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H3" />
      <path d="M16.5 12.5h.01" />
    </>
  ),
  history: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  scroll: (
    <>
      <path d="M7 3h10a2 2 0 0 1 2 2v12a3 3 0 0 1-3 3H6a2 2 0 0 1-2-2V6" />
      <path d="M4 6a2 2 0 0 1 2-2h1" />
      <path d="M8 8h7M8 12h7M8 16h4" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  academy: (
    <>
      <path d="M12 4l9 4-9 4-9-4 9-4z" />
      <path d="M6.5 10v4.5c0 1.2 2.5 2.5 5.5 2.5s5.5-1.3 5.5-2.5V10" />
      <path d="M21 8v4.5" />
    </>
  ),
  book: (
    <>
      <path d="M12 6.5C10.5 5.3 8.5 5 6 5H4v12h2.5c2 0 3.7.3 5.5 1.3" />
      <path d="M12 6.5C13.5 5.3 15.5 5 18 5h2v12h-2.5c-2 0-3.7.3-5.5 1.3" />
      <path d="M12 6.5v11.8" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M15 9l-1.8 4.2L9 15l1.8-4.2z" />
    </>
  ),
  lightbulb: (
    <>
      <path d="M9 18h6" />
      <path d="M10 21h4" />
      <path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.9 1 1 1.7l.1.5h5l.1-.5c.1-.7.5-1.3 1-1.7A6 6 0 0 0 12 3z" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h8" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  refresh: (
    <>
      <path d="M20 11a8 8 0 0 0-13.7-4.9L4 8" />
      <path d="M4 4v4h4" />
      <path d="M4 13a8 8 0 0 0 13.7 4.9L20 16" />
      <path d="M20 20v-4h-4" />
    </>
  ),
  "arrow-right": <path d="M5 12h14M13 6l6 6-6 6" />,
};

interface Props {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
}

export function Icon({ name, size = 24, className, strokeWidth = 1.6 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
