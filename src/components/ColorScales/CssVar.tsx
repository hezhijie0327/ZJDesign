import { CODE_CHIP, cn } from "../../styles/index.ts";

export interface CssVarProps {
  /** The custom property name, `--bg` (the leading `--` optional) */
  name: string;
  /** Resolve and preview the live value (default on) */
  preview?: boolean;
  className?: string;
}

/** CssVar: the token reference chip — mono var name, a swatch preview of
 *  its live value beside it. */
export function CssVar({ name, preview = true, className }: CssVarProps) {
  const varName = name.startsWith("--") ? name : `--${name}`;
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      {preview ? (
        <span
          aria-hidden="true"
          className="inline-block size-3.5 rounded-full border border-line"
          style={{ background: `var(${varName})` }}
        />
      ) : null}
      <span className={CODE_CHIP}>{varName}</span>
    </span>
  );
}
