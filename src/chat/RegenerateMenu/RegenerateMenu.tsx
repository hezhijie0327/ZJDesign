import { AlignLeft, ArrowUp, ChevronDown, Minimize2, RotateCcw, Sparkles } from "lucide-react";
import { type KeyboardEvent as ReactKeyboardEvent, type ReactNode, useRef, useState } from "react";

import { IconButton } from "../../atoms/IconButton/index.ts";
import { Input } from "../../elements/Input/index.ts";
import { Tooltip } from "../../elements/Tooltip/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn } from "../../styles/index.ts";
import { ChatMenu, type ChatMenuItem } from "../ChatMenu/index.ts";

export interface RegeneratePreset {
  id: string;
  label: string;
  instruction: string;
  icon?: ReactNode;
}

export interface RegenerateMenuLabels {
  regenerate?: string;
  more?: string;
  suggestPlaceholder?: string;
  submit?: string;
  tryAgain?: string;
  addDetails?: string;
  moreConcise?: string;
  detailInstruction?: string;
  conciseInstruction?: string;
}

export interface RegenerateMenuProps {
  onRegenerate: (instruction?: string) => void;
  presets?: readonly RegeneratePreset[];
  allowCustomInstruction?: boolean;
  /** Opt-in legacy "Try again" row inside the menu (off by default — the split left icon already retries) */
  showTryAgain?: boolean;
  disabled?: boolean;
  labels?: RegenerateMenuLabels;
  className?: string;
}

/** Split regenerate control: ONE hairline capsule joining instant retry
 *  (`RotateCcw`) and the suggestion chevron — menu carries the suggestion
 *  input + icon-aligned presets without a duplicate retry row. */
export function RegenerateMenu({
  onRegenerate,
  presets,
  allowCustomInstruction = true,
  showTryAgain = false,
  disabled = false,
  labels,
  className,
}: RegenerateMenuProps) {
  const t = useZjT();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const anchorRef = useRef<HTMLButtonElement | null>(null);
  const composingRef = useRef(false);

  const regenerateLabel = labels?.regenerate ?? t("chat.regenerate");
  const moreLabel = labels?.more ?? t("chat.regenerateMenu");
  const placeholder = labels?.suggestPlaceholder ?? t("chat.regenerateSuggestPlaceholder");
  const submitLabel = labels?.submit ?? t("chat.regenerateSubmit");

  const resolvedPresets: readonly RegeneratePreset[] = presets ?? [
    {
      id: "more-details",
      label: labels?.addDetails ?? t("chat.regenerateMoreDetails"),
      instruction: labels?.detailInstruction ?? t("chat.regenerateMoreDetails"),
      icon: <AlignLeft aria-hidden="true" className="size-3.5" />,
    },
    {
      id: "more-concise",
      label: labels?.moreConcise ?? t("chat.regenerateMoreConcise"),
      instruction: labels?.conciseInstruction ?? t("chat.regenerateMoreConcise"),
      icon: <Minimize2 aria-hidden="true" className="size-3.5" />,
    },
  ];

  const submitSuggestion = () => {
    const instruction = draft.trim();
    if (!instruction || disabled) return;
    setOpen(false);
    setDraft("");
    onRegenerate(instruction);
  };

  const onInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !composingRef.current &&
      !event.nativeEvent.isComposing &&
      event.keyCode !== 229
    ) {
      event.preventDefault();
      submitSuggestion();
    }
  };

  const menuItems: ChatMenuItem[] = [
    ...(showTryAgain
      ? [
          {
            key: "try-again",
            label: labels?.tryAgain ?? t("chat.regenerateTryAgain"),
            icon: <RotateCcw aria-hidden="true" className="size-3.5" />,
            onClick: () => onRegenerate(),
          },
        ]
      : []),
    ...resolvedPresets.map((preset) => ({
      key: preset.id,
      label: preset.label,
      icon: preset.icon ?? <Sparkles aria-hidden="true" className="size-3.5" />,
      onClick: () => onRegenerate(preset.instruction),
    })),
  ];

  const headerNode = allowCustomInstruction ? (
    <div className="flex items-center gap-1.5 px-1 pt-0.5 pb-1">
      <Input
        aria-label={placeholder}
        className="h-8 flex-1"
        disabled={disabled}
        placeholder={placeholder}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={onInputKeyDown}
        onCompositionStart={() => {
          composingRef.current = true;
        }}
        onCompositionEnd={() => {
          composingRef.current = false;
        }}
      />
      <IconButton label={submitLabel} disabled={disabled || !draft.trim()} size="sm" onClick={submitSuggestion}>
        <ArrowUp aria-hidden="true" className="size-3.5" />
      </IconButton>
    </div>
  ) : undefined;

  return (
    <div
      className={cn(
        "inline-flex h-7 shrink-0 items-center rounded-full border border-line/80 bg-surface",
        disabled && "opacity-50",
        className,
      )}
      data-popup-open={open ? "" : undefined}
    >
      <Tooltip content={regenerateLabel}>
        <button
          aria-label={regenerateLabel}
          className="grid size-7 place-items-center rounded-l-full text-ink-2 transition-colors dur-fast hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-40"
          disabled={disabled}
          type="button"
          onClick={() => onRegenerate()}
        >
          <RotateCcw aria-hidden="true" className="size-3.5" />
        </button>
      </Tooltip>
      <span aria-hidden="true" className="h-3.5 w-px shrink-0 bg-line" />
      <Tooltip content={moreLabel}>
        <button
          ref={anchorRef}
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label={moreLabel}
          className="grid h-7 w-6 place-items-center rounded-r-full text-ink-3 transition-colors dur-fast hover:bg-surface-2 hover:text-ink disabled:pointer-events-none disabled:opacity-40"
          disabled={disabled}
          type="button"
          onClick={() => setOpen((prev) => !prev)}
        >
          <ChevronDown
            aria-hidden="true"
            className={cn("size-3 transition-transform dur-base", open && "rotate-180")}
          />
        </button>
      </Tooltip>
      <ChatMenu
        align="end"
        anchorRef={anchorRef}
        ariaLabel={regenerateLabel}
        className="w-60"
        header={headerNode}
        items={menuItems}
        open={open}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}
