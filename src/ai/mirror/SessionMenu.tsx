// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { Bot, Check, ChevronDown } from "lucide-react";
import { useCallback, useRef } from "react";
import { Button } from "../../atoms/Button/Button.tsx";
import { Popover } from "../../elements/Popover/Popover.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { hostnameOf } from "../../lib/url.ts";
import { cn } from "../../styles/cn.ts";
import type { MirrorView } from "./mirrorParts.tsx";
import { SelectableRow } from "./SelectableRow.tsx";
import { sessionDisplayName } from "./sessionLabels.ts";

export interface SessionListProps {
  entries: Array<[string, MirrorView]>;
  activeId: string;
  onPick: (id: string) => void;
}

/** Vertical session rows on shared `SelectableRow` (`Button` toggle-button
 *  `aria-pressed` semantics so native button role and explicit pressed state
 *  both hold; identity label on top, page title/host below). */
export function SessionList({ entries, activeId, onPick }: SessionListProps) {
  const t = useZjT();
  return (
    <div className="space-y-0.5">
      {entries.map(([sid, item]) => {
        const active = sid === activeId;
        const name = sessionDisplayName(sid, t);
        const subtitle = item.title || hostnameOf(item.url) || sid;
        return (
          <SelectableRow active={active} ariaPressed={active} dataSessionId={sid} key={sid} onClick={() => onPick(sid)}>
            <Bot aria-hidden="true" className={cn("size-4 shrink-0", active ? "text-accent" : "text-ink-3")} />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-control font-medium">{name}</span>
              <span className="block truncate text-xs text-ink-3">{subtitle}</span>
            </span>
            {item.tabs && item.tabs.length > 1 ? (
              <span className="shrink-0 font-mono text-xs tabular-nums text-ink-3">{item.tabs.length}</span>
            ) : null}
            <Check
              aria-hidden="true"
              className={cn(
                "size-4 shrink-0 text-accent transition-opacity dur-fast ease-standard",
                active ? "opacity-100" : "opacity-0",
              )}
            />
          </SelectableRow>
        );
      })}
    </div>
  );
}

export interface SessionMenuProps {
  entries: Array<[string, MirrorView]>;
  activeId: string;
  onPick: (id: string) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  container?: HTMLElement | null;
  className?: string;
}

/** Status-strip session selector pill (`Button` root) opening a `role="dialog"`
 *  `Popover` (matches `aria-haspopup="dialog"`) whose Escape rides the shared
 *  overlay stack so an enclosing takeover never closes along with it. */
export function SessionMenu({ entries, activeId, onPick, open, onOpenChange, container, className }: SessionMenuProps) {
  const t = useZjT();
  const anchorRef = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => onOpenChange(false), [onOpenChange]);
  const currentName = sessionDisplayName(activeId, t);
  return (
    <>
      <Button
        ref={anchorRef}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={`${t("ai_browser_sessions")}: ${currentName}`}
        className={cn(
          "inline-flex h-7 min-w-0 max-w-40 shrink-0 items-center gap-1 rounded-full px-2 text-control font-medium transition-colors dur-fast",
          open ? "bg-accent-soft text-accent" : "text-ink-2 hover:bg-surface-2 hover:text-ink",
          className,
        )}
        data-session-menu-trigger=""
        onClick={() => onOpenChange(!open)}
        title={`${t("ai_browser_sessions")} — ${currentName}`}
        variant="bare"
      >
        <Bot aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
        <span className="truncate">{currentName}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn("size-3 shrink-0 text-ink-3 transition-transform dur-fast", open && "rotate-180")}
        />
      </Button>
      <Popover
        align="start"
        anchorRef={anchorRef}
        className="w-72 max-w-[calc(100vw-1.5rem)]"
        container={container}
        onClose={close}
        open={open}
        role="dialog"
        side="bottom"
        title={t("ai_browser_sessions")}
        variant="strong"
      >
        <div className="p-1.5">
          <SessionList
            activeId={activeId}
            entries={entries}
            onPick={(id) => {
              onPick(id);
              close();
            }}
          />
        </div>
      </Popover>
    </>
  );
}
