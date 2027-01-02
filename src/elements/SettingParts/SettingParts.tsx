import type { ReactNode } from "react";
import { ROW_LABEL } from "../../atoms/Kbd/Kbd.tsx";
import type { StatusTone } from "../../atoms/StatusChip/StatusChip.tsx";
import { StatusChip } from "../../atoms/StatusChip/StatusChip.tsx";
import { cn } from "../../styles/cn.ts";
import { CARD_FLAT, ICON_TILE_SOFT, PANEL_ROW } from "../../styles/fragments.ts";

/** The panel furniture shared by the slide-in panels (preferences,
 *  knowledge, stats — the ZJSearch panels, family-wide): sectioned cards,
 *  section bands and the icon-tile setting rows. One source of truth —
 *  tuning a radius or a hover tint here retunes every panel at once. */

function IconTile({ children }: { children: ReactNode }) {
  return <span className={cn(ICON_TILE_SOFT, "size-10 rounded-xl")}>{children}</span>;
}

export interface SettingRowProps {
  icon: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** The right-side control (or the stacked content below the row) */
  children?: ReactNode;
  /** Stack the control under the title (mobile rows) */
  stacked?: boolean;
}

/** One settings row: icon tile + title/description on the left, control on
 *  the right. */
export function SettingRow({ icon, title, description, children, stacked }: SettingRowProps) {
  if (stacked) {
    return (
      <div className="px-5 py-5 transition-colors dur-fast ease-standard hover:bg-surface-2/40 sm:px-6">
        <div className="flex items-center gap-4">
          <IconTile>{icon}</IconTile>
          <div className="min-w-0">
            <p className="text-sm font-medium text-ink">{title}</p>
            {description ? <p className="mt-0.5 text-xs leading-relaxed text-ink-3">{description}</p> : null}
          </div>
        </div>
        {children ? <div className="mt-4 sm:ps-14">{children}</div> : null}
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-3 px-5 py-5 transition-colors dur-fast ease-standard hover:bg-surface-2/40 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-6">
      <div className="flex min-w-0 items-center gap-4">
        <IconTile>{icon}</IconTile>
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink">{title}</p>
          {description ? <p className="mt-0.5 text-xs leading-relaxed text-ink-3">{description}</p> : null}
        </div>
      </div>
      {children ? <div className="shrink-0">{children}</div> : null}
    </div>
  );
}

export interface SettingsCardProps {
  children: ReactNode;
  className?: string;
}

/** The sectioned card: divide-y rows inside one rounded surface (no
 *  automatic entrance animation on passive containers — §6 restraint and
 *  never a double fade inside Modals/Drawers). */
export function SettingsCard({ children, className }: SettingsCardProps) {
  return <div className={cn(CARD_FLAT, "divide-y divide-line overflow-hidden", className)}>{children}</div>;
}

export interface SectionLabelProps {
  label: string;
  /** Right-side slot (a "manage all" link, a toggle) */
  actions?: ReactNode;
}

/** Section header inside a SettingsCard — the card's divide-y draws the
 *  separators, so a fragment of header + rows works as one group. */
export function SectionLabel({ actions, label }: SectionLabelProps) {
  return (
    <div className="flex items-center gap-2 bg-surface-2 px-5 py-2.5 sm:px-6">
      <p className="min-w-0 flex-1 text-xs font-medium text-ink-3">{label}</p>
      {actions}
    </div>
  );
}

export interface StatusRowProps {
  label: string;
  tone: StatusTone;
  text: string;
  /** Optional action buttons riding next to the chip. */
  children?: ReactNode;
}

/** A device-panel row: label on the left, status chip + optional actions on
 *  the right (SERIAL / VIDEO / PERMISSIONS rows all share this shape). */
export function StatusRow({ label, tone, text, children }: StatusRowProps) {
  return (
    <div className={cn(PANEL_ROW, "flex-wrap gap-x-3 gap-y-1.5")}>
      <span className={ROW_LABEL}>{label}</span>
      <span className="ms-auto flex max-w-full flex-wrap items-center justify-end gap-1.5">
        <StatusChip tone={tone} text={text} />
        {children}
      </span>
    </div>
  );
}
