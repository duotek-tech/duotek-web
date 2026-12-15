import { ReactNode } from "react";

export function SectionIntro({ label, title, copy, dark = false, children }: { label: string; title: ReactNode; copy?: string; dark?: boolean; children?: ReactNode }) {
  return <div className={`section-intro${dark ? " section-intro-dark" : ""}`} data-reveal><span className="eyebrow">{label}</span><h2>{title}</h2>{copy && <p>{copy}</p>}{children}</div>;
}

export function Eyebrow({ children }: { children: ReactNode }) { return <span className="eyebrow">{children}</span>; }
