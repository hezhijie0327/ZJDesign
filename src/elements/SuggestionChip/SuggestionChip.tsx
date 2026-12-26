import { MessageCircleQuestion } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";
import { OUTLINE_PILL } from "../../styles/fragments.ts";

export interface SuggestionChipProps {
  children: ReactNode;
  onClick: () => void;
  className?: string;
  dir?: string;
  disabled?: boolean;
}

/** The ONE click-to-search suggestion chip: outline pill + question glyph.
 *  Shared by the SERP related-search strip (`SuggestionsBox`), the infobox
 *  related-topic groups (`Infobox`), and the chat follow-up chips
 *  (`FollowUp`) so the grammar never forks again. */
export function SuggestionChip({ children, onClick, className, dir, disabled = false }: SuggestionChipProps) {
  return (
    <Button
      variant="bare"
      className={cn(OUTLINE_PILL, "bg-transparent px-3 py-1.5 font-normal", className)}
      dir={dir}
      disabled={disabled}
      onClick={onClick}
      type="button"
    >
      <MessageCircleQuestion aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
      {children}
    </Button>
  );
}
