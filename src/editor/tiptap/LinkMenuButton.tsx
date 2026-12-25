// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import type { Editor } from "@tiptap/react";
import { Link as LinkIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { useOverlayPanel } from "../../elements/Drawer/overlayPanel.ts";
import { Popover } from "../../elements/Popover/Popover.tsx";
import { SearchBox } from "../../elements/SearchBox/SearchBox.tsx";
import { useZjT } from "../../i18n/context.tsx";
import { resolveMenuPortalTarget } from "./menuUtils.ts";
import { ToolButton } from "./ToolButton.tsx";

/** Normalize a user-typed URL into a safe href: prepends https:// when no
 *  scheme is given, allows http(s)/mailto/tel and relative # or / paths, and
 *  rejects javascript:/data:/vbscript: and other unsafe protocols. */
export function normalizeLinkHref(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const compact = trimmed.replace(/\s+/g, "");
  if (/^(javascript|data|vbscript):/i.test(compact)) return null;

  let candidate = trimmed;
  if (trimmed.startsWith("//")) {
    candidate = `https:${trimmed}`;
  } else if (trimmed.startsWith("#") || trimmed.startsWith("/")) {
    candidate = trimmed;
  } else if (!/^(https?:|mailto:|tel:)/i.test(trimmed)) {
    candidate = `https://${trimmed}`;
  }

  try {
    const parsed = new URL(candidate, window.location.href);
    if (!["http:", "https:", "mailto:", "tel:"].includes(parsed.protocol)) return null;
    return candidate;
  } catch {
    return null;
  }
}

export interface LinkMenuButtonProps {
  editor: Editor;
  active: boolean;
  label?: string;
  onOpenChange?: (open: boolean) => void;
}

/** Shared link insertion / edit menu used by TipTapToolbar and TipTapBubbleMenu:
 *  URL is typed into a TipTap plain field (format text — URL underscores,
 *  ampersands and query strings are never markdown-escaped), prefilled from
 *  the current link mark, and applied to the extended mark range or inserted
 *  as linked text on an empty selection. */
export function LinkMenuButton({ editor, active, label, onOpenChange }: LinkMenuButtonProps) {
  const t = useZjT();
  const resolvedLabel = label ?? t("editor.link");
  const urlLabel = t("editor.linkPrompt");
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState("");
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);
  const overlayPanel = useOverlayPanel();

  useEffect(() => {
    if (open && !wasOpenRef.current && !editor.isDestroyed) {
      const current = editor.getAttributes("link").href;
      setUrl(typeof current === "string" ? current : "");
    }
    wasOpenRef.current = open;
  }, [open, editor]);

  const setMenuOpen = (next: boolean) => {
    setOpen(next);
    onOpenChange?.(next);
  };

  const finishToEditor = () => {
    setMenuOpen(false);
    queueMicrotask(() => {
      if (!editor.isDestroyed) editor.commands.focus();
    });
  };

  const applyUrl = (submitted?: string) => {
    const clean = normalizeLinkHref(submitted ?? url);
    if (!clean || editor.isDestroyed) return;
    const { empty } = editor.state.selection;
    if (!empty || editor.isActive("link")) {
      editor.chain().focus().extendMarkRange("link").setLink({ href: clean }).run();
    } else {
      editor
        .chain()
        .focus()
        .insertContent({
          type: "text",
          text: clean,
          marks: [{ type: "link", attrs: { href: clean } }],
        })
        .run();
    }
    finishToEditor();
  };

  const removeLink = () => {
    if (editor.isDestroyed) return;
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    finishToEditor();
  };

  return (
    <>
      <ToolButton ref={btnRef} active={active} expanded={open} label={resolvedLabel} onClick={() => setMenuOpen(!open)}>
        <LinkIcon className="size-4" />
      </ToolButton>
      <Popover
        align="start"
        anchorRef={btnRef}
        className="w-72 p-3"
        container={resolveMenuPortalTarget(editor, overlayPanel) ?? undefined}
        focusOnOpen
        onClose={() => setMenuOpen(false)}
        open={open}
        role="dialog"
        side="bottom"
        variant="strong"
      >
        <div className="flex flex-col gap-2">
          <SearchBox
            label={urlLabel}
            onChange={setUrl}
            onSubmit={(value) => applyUrl(value)}
            placeholder="https://example.com"
            singleLine
            value={url}
            variant="field"
          />
          <div className="flex items-center justify-end gap-1.5">
            {active ? (
              <Button onClick={removeLink} size="sm" variant="ghost">
                {t("editor.linkRemove")}
              </Button>
            ) : null}
            <Button disabled={!url.trim()} onClick={() => applyUrl()} size="sm" variant="primary">
              {t("editor.linkApply")}
            </Button>
          </div>
        </div>
      </Popover>
    </>
  );
}
