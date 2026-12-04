import { memo, type ReactNode } from "react";

export interface FreezeProps {
  frozen: boolean;
  children: ReactNode;
}

/** Freeze: snapshot children — when `frozen` flips true, the captured
 *  subtree stops re-rendering (React.memo boundary keyed by the frozen
 *  flag). The "settle the stream, stop re-painting history" face. */
export function Freeze({ frozen, children }: FreezeProps) {
  if (frozen) {
    return <MemoBoundary>{children}</MemoBoundary>;
  }
  return <>{children}</>;
}

const MemoBoundary = memo(function MemoBoundary({ children }: { children: ReactNode }) {
  return <>{children}</>;
});
