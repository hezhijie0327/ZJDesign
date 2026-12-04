import { cn } from "../../styles/index.ts";

export type SpinnerSize = 3 | 3.5 | 4 | 5;

const SIZES: Record<SpinnerSize, string> = {
  3: "size-3 border-[1.5px]",
  3.5: "size-3.5 border-2",
  4: "size-4 border-2",
  5: "size-5 border-2",
};

export interface SpinnerProps {
  size?: SpinnerSize;
  /** Accessible label; omit for a decorative spinner (aria-hidden stays on) */
  label?: string;
  className?: string;
}

/** The family loading disc: the token-paced ring (`--animate-spin-slow`,
 *  1.6 s linear — slower than Tailwind's default so streaming UI reads
 *  calm) on a transparent head, inheriting currentColor. */
export function Spinner({ size = 3.5, label, className }: SpinnerProps) {
  const ring = cn(
    "inline-block animate-spin-slow rounded-full border-current border-t-transparent",
    SIZES[size],
    className,
  );
  if (label) {
    return <span aria-label={label} className={ring} role="status" />;
  }
  return <span aria-hidden="true" className={ring} />;
}
