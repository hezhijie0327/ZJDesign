import { CITE_CHIP, CITE_CHIP_HOVER, CITE_CHIP_PHANTOM, cn } from "../../styles/index.ts";

export interface CitationProps {
  /** The [n] source number */
  n: number;
  /** Click (locate the source rail row); absent renders the phantom chip */
  onClick?: () => void;
  className?: string;
}

/** Citation: the [n] source chip (CITE_CHIP language) — clickable when the
 *  source exists, phantom-muted otherwise. */
export function Citation({ n, onClick, className }: CitationProps) {
  if (!onClick) {
    return (
      <span aria-label={`source ${n}`} className={cn(CITE_CHIP_PHANTOM, className)}>
        {n}
      </span>
    );
  }
  return (
    <button
      aria-label={`go to source ${n}`}
      className={cn(CITE_CHIP, CITE_CHIP_HOVER, className)}
      onClick={onClick}
      type="button"
    >
      {n}
    </button>
  );
}
