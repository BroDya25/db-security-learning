import type { ReactNode } from "react";

interface PillProps {
  tone?: "muted" | "brand" | "success" | "warning";
  className?: string;
  children: ReactNode;
}

export function Pill({ tone = "muted", className = "", children }: PillProps) {
  const toneClass = tone === "muted" ? "" : ` pill--${tone}`;
  return <span className={`pill${toneClass} ${className}`.trim()}>{children}</span>;
}
