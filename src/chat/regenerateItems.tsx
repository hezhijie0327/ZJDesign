import { AlignLeft, Minimize2, RotateCcw, SlidersHorizontal, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

import type { ChatMenuItem } from "./ChatMenu/ChatMenu.tsx";

/** Default LLM instruction phrases for regenerate presets (distinct from UI
 *  button labels; hosts/locale catalogs can override via labels fields). */
export const DEFAULT_REGENERATE_DETAIL_INSTRUCTION =
  "Add more detail, concrete specifics and supporting evidence to the answer while keeping it clear and well structured.";
export const DEFAULT_REGENERATE_CONCISE_INSTRUCTION =
  "Make the answer more concise and direct: cut repetition and filler while preserving every key fact and conclusion.";

export interface RegeneratePreset {
  id: string;
  label: string;
  instruction: string;
  icon?: ReactNode;
}

export interface RegeneratePresetLabels {
  addDetails?: string;
  moreConcise?: string;
  detailInstruction?: string;
  conciseInstruction?: string;
}

type PresetTranslator = (
  key:
    | "chat.regenerateMoreDetails"
    | "chat.regenerateMoreConcise"
    | "chat.regenerateDetailInstruction"
    | "chat.regenerateConciseInstruction",
) => string;

/** Single source for regenerate presets: ids, labels, icons and LLM instructions. */
export function buildRegeneratePresets(t: PresetTranslator, labels?: RegeneratePresetLabels): RegeneratePreset[] {
  return [
    {
      id: "more-details",
      label: labels?.addDetails ?? t("chat.regenerateMoreDetails"),
      instruction: labels?.detailInstruction ?? t("chat.regenerateDetailInstruction"),
      icon: <AlignLeft aria-hidden="true" className="size-3.5" />,
    },
    {
      id: "more-concise",
      label: labels?.moreConcise ?? t("chat.regenerateMoreConcise"),
      instruction: labels?.conciseInstruction ?? t("chat.regenerateConciseInstruction"),
      icon: <Minimize2 aria-hidden="true" className="size-3.5" />,
    },
  ];
}

/** Flat preset menu items for regenerate preset rows. */
export function buildRegeneratePresetItems(
  presets: readonly RegeneratePreset[],
  onPick: (instruction: string) => void,
): ChatMenuItem[] {
  return presets.map((preset) => ({
    key: preset.id,
    label: preset.label,
    icon: preset.icon ?? <Sparkles aria-hidden="true" className="size-3.5" />,
    onClick: () => onPick(preset.instruction),
  }));
}

/** Overflow-menu regenerate section for ChatMessageFooter: direct regenerate
 *  row plus icon-aligned preset submenu sharing the same preset builder. */
export function buildRegenerateOverflowItems(opts: {
  t: PresetTranslator & ((key: "chat.regenerateMenu") => string);
  onRegenerate: (instruction?: string) => void;
  regenerateLabel: string;
  regenerateMenuLabel?: string;
  presetLabels?: RegeneratePresetLabels;
}): ChatMenuItem[] {
  const presets = buildRegeneratePresets(opts.t, opts.presetLabels);
  return [
    {
      key: "regenerate",
      label: opts.regenerateLabel,
      icon: <RotateCcw aria-hidden="true" className="size-3.5" />,
      onClick: () => opts.onRegenerate(undefined),
    },
    {
      key: "regenerate-presets",
      label: opts.regenerateMenuLabel ?? opts.t("chat.regenerateMenu"),
      icon: <SlidersHorizontal aria-hidden="true" className="size-3.5" />,
      children: buildRegeneratePresetItems(presets, (instruction) => opts.onRegenerate(instruction)),
    },
  ];
}
