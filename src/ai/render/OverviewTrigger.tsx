import { ChevronDown, Sparkles } from "lucide-react";
import { Button } from "../../atoms/Button/Button.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { cn } from "../../styles/cn.ts";
import { META_TOGGLE } from "../../styles/fragments.ts";
import type { OverviewPhase } from "./overviewTypes.ts";

export interface OverviewTriggerProps {
  phase: OverviewPhase;
  /** the card's visibility — the trigger is its disclosure */
  open: boolean;
  /** the overview's streamed text is non-empty (the disclosure's payload) */
  hasContent: boolean;
  onToggle: () => void;
}

/** Meta-row entry: the chevron (disclosure affordance) renders only when
 *  `hasContent` is true — an empty/failed overview reads as a plain action. */
export function OverviewTrigger({ phase, open, hasContent, onToggle }: OverviewTriggerProps) {
  const t = useZjT();
  return (
    <Button
      aria-controls={hasContent ? "ai-answer-card" : undefined}
      aria-expanded={hasContent ? open : undefined}
      className={cn(META_TOGGLE, "text-control")}
      onClick={onToggle}
      variant="bare"
    >
      <Sparkles className="size-3 shrink-0" />
      {phase === "streaming"
        ? t("ai_overview_running")
        : phase === "error"
          ? t("ai_overview_failed")
          : t("ai_overview")}
      {hasContent ? (
        <ChevronDown className={cn("size-3.5 transition-transform dur-base ease-standard", open && "rotate-180")} />
      ) : null}
    </Button>
  );
}
