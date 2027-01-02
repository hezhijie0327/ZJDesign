import type { ButtonHTMLAttributes, ComponentType, ReactNode } from "react";
import { isValidElement } from "react";

import { Button } from "../../atoms/Button/Button.tsx";
import { cn } from "../../styles/cn.ts";

/** The tab icon: a Lucide component (receives the size/class from the tab)
 *  or an already-rendered node (the hosts' translated icon elements). */
export type TabIcon = ComponentType<{ className?: string }> | ReactNode;

export interface TabButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** Leading icon — a component receives size/class from the tab, a node renders directly */
  icon?: TabIcon;
  label: ReactNode;
  selected?: boolean;
  /** Optional trailing badge/count node */
  badge?: ReactNode;
  /** Render the amber underline indicator bar (default true; pass false for pill/touch skins) */
  indicator?: boolean;
  /** Icon sizing classes (default underline `"mt-[3px] size-3.5 shrink-0"`) */
  iconClassName?: string;
}

/** Whether the tab icon is a component (a function component or a
 *  forwardRef/memo object — lucide icons are forwardRef) rather than an
 *  already-rendered node. */
function isTabIconComponent(icon: TabIcon | undefined): icon is ComponentType<{ className?: string }> {
  if (!icon || typeof icon === "string" || typeof icon === "number" || typeof icon === "boolean") {
    return false;
  }
  if (isValidElement(icon) || Array.isArray(icon)) {
    return false;
  }
  return typeof icon === "function" || typeof icon === "object";
}

/** Render the tab icon: a component receives the tab's glyph class, a node
 *  renders inside a sized inline-flex box (never dropped). */
function renderTabIcon(icon: TabIcon | undefined, className: string): ReactNode {
  if (!icon) {
    return null;
  }
  if (isTabIconComponent(icon)) {
    const Icon = icon;
    return <Icon className={className} />;
  }
  return (
    <span aria-hidden="true" className={cn("inline-flex shrink-0 items-center justify-center", className)}>
      {icon}
    </span>
  );
}

/** The ONE tab button component (`role="tab"` with `aria-selected` when placed
 *  in a `Tabs` tablist; standalone `aria-pressed` toggle button when `role` is
 *  omitted, keeping ZJSearch's direct `TabButton` filter chips unchanged).
 *  Supports component or ReactNode icons, optional badge and the amber
 *  underline indicator. */
export function TabButton({
  icon,
  label,
  title,
  selected = false,
  badge,
  indicator = true,
  iconClassName = "mt-[3px] size-3.5 shrink-0",
  className,
  role,
  onClick,
  ...rest
}: TabButtonProps) {
  const isTab = role === "tab";
  return (
    <Button
      {...rest}
      variant="bare"
      role={role}
      aria-pressed={isTab ? undefined : selected}
      aria-selected={isTab ? selected : undefined}
      className={cn(
        "relative flex min-w-0 shrink-0 items-start gap-1.5 px-4 py-2 text-control transition-colors dur-fast ease-standard",
        selected ? "font-medium text-accent" : "text-ink-2 hover:text-ink",
        className,
      )}
      onClick={onClick}
      title={title}
      type="button"
    >
      {renderTabIcon(icon, iconClassName)}
      {/* min-w-0 + text-balance: squeezed hosts (a wrapping category grid)
          wrap a long label into two even lines instead of breaking the row */}
      <span className={cn("min-w-0", indicator && "leading-5 text-balance")}>{label}</span>
      {badge}
      {indicator ? (
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent-strong transition-opacity dur-base ease-standard",
            selected ? "opacity-100" : "opacity-0",
          )}
        />
      ) : null}
    </Button>
  );
}
