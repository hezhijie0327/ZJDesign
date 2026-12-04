import { cn } from "../../styles/index.ts";
import { CopyButton } from "../CopyButton/index.ts";

export interface ColorScalesProps {
  /** Rows of the scale: token family name + its light/dark/strong tokens */
  families: readonly { name: string; tokens: readonly { name: string; value: string }[] }[];
  className?: string;
}

/** ColorScales: the token-scale chart — one row per family, a swatch strip
 *  per row with the var name on hover (the design-tokens face for docs
 *  pages). */
export function ColorScales({ families, className }: ColorScalesProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {families.map((family) => (
        <div key={family.name}>
          <p className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-3">{family.name}</p>
          <div className="flex overflow-hidden rounded-lg border border-line">
            {family.tokens.map((token) => (
              <div
                className="group min-w-0 flex-1"
                key={token.name}
                style={{ background: token.value }}
                title={token.name}
              >
                <div className="h-9" />
                <div className="flex items-center justify-between gap-1 border-t border-line/60 bg-surface px-1.5 py-0.5">
                  <span className="truncate font-mono text-[10px] text-ink-3">{token.name}</span>
                  <span className="opacity-0 transition-opacity group-hover:opacity-100">
                    <CopyButton
                      label={`copy ${token.name}`}
                      value={`var(${token.name})`}
                      variant="icon"
                      className="!size-5 [&>svg]:size-3"
                    />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
