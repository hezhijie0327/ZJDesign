import { Sparkles } from "lucide-react";

import { useZjT } from "../i18n/index.ts";
import { CHIP_OUTLINE, CHIP_OUTLINE_IDLE, cn, ICON_TILE_SOFT } from "../styles/index.ts";

export interface PromptStarterItem {
  title: string;
  description?: string;
  /** text sent on select (defaults to title) */
  prompt?: string;
}

export interface PromptStartersProps {
  items: Array<string | PromptStarterItem>;
  /** prompt is the resolved prompt text (item.prompt ?? item.title / string) */
  onSelect: (prompt: string, index: number) => void;
  /** heading text (default: t("chat.startersTitle")); pass "" or null to hide */
  title?: string | null;
  /** cards = empty-state grid cards; chips = compact follow-up pills */
  variant?: "cards" | "chips";
  disabled?: boolean;
  className?: string;
}

function resolveStarter(item: string | PromptStarterItem): PromptStarterItem {
  return typeof item === "string" ? { title: item, prompt: item } : item;
}

/** Starter prompts for an empty conversation ("cards") or follow-up
 *  suggestions under the last answer ("chips"). Pure native buttons, no
 *  empty heading nodes when title is ""/null. */
export function PromptStarters({
  items,
  onSelect,
  title,
  variant = "cards",
  disabled = false,
  className,
}: PromptStartersProps) {
  const t = useZjT();
  const heading = title === undefined ? t("chat.startersTitle") : title;
  if (items.length === 0) return null;

  if (variant === "chips") {
    return (
      <div className={cn("flex flex-col gap-2", className)}>
        {heading ? <h2 className="text-xs font-medium text-ink-3">{heading}</h2> : null}
        <div className="flex flex-wrap items-center gap-1.5">
          {items.map((raw, index) => {
            const item = resolveStarter(raw);
            const prompt = item.prompt ?? item.title;
            return (
              <button
                className={cn(CHIP_OUTLINE, CHIP_OUTLINE_IDLE, "max-w-full bg-surface")}
                disabled={disabled}
                key={`${item.title}-${index}`}
                type="button"
                onClick={() => onSelect(prompt, index)}
              >
                <span className="truncate">{item.title}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {heading ? <h2 className="text-sm font-medium text-ink-2">{heading}</h2> : null}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {items.map((raw, index) => {
          const item = resolveStarter(raw);
          const prompt = item.prompt ?? item.title;
          return (
            <button
              className="card-lift flex min-w-0 items-start gap-3 rounded-card border border-line bg-surface px-4 py-3 text-left shadow-card hover:border-accent/50 disabled:pointer-events-none disabled:opacity-50"
              disabled={disabled}
              key={`${item.title}-${index}`}
              type="button"
              onClick={() => onSelect(prompt, index)}
            >
              <span aria-hidden="true" className={cn(ICON_TILE_SOFT, "size-8")}>
                <Sparkles className="size-4" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-ink">{item.title}</span>
                {item.description ? (
                  <span className="mt-0.5 block text-xs leading-relaxed text-ink-3">{item.description}</span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
