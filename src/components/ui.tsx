import type { ReactNode } from "react";

/* Page frame. Astryx's Section nests its content, so grid classes would miss the children. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>;
}
