import { MonitorDown } from "lucide-react";
import { useEffect, useState } from "react";

import { promptInstall, watchPwaInstall } from "../../hooks/index.ts";
import { useZjT } from "../../i18n/index.ts";
import { cn, ICON_BTN } from "../../styles/index.ts";

export interface InstallAppButtonProps {
  /** Accessible label & tooltip (defaults to package i18n catalog) */
  label?: string;
  /** Optional callback receiving the prompt outcome ("accepted" | "dismissed" | "unavailable") */
  onOutcome?: (outcome: "accepted" | "dismissed" | "unavailable") => void;
  className?: string;
}

/** PWA "Install App" icon button driven by beforeinstallprompt (DESIGN.md §18).
 *  Starts hidden until after mount so prerendered / SSR pages never mismatch
 *  hydration; iOS Safari never dispatches the event so the button stays absent. */
export function InstallAppButton({ label, onOutcome, className }: InstallAppButtonProps) {
  const t = useZjT();
  const [available, setAvailable] = useState(false);
  useEffect(() => watchPwaInstall(setAvailable), []);
  if (!available) {
    return null;
  }
  const text = label ?? t("nav.installApp");
  return (
    <button
      aria-label={text}
      className={cn(ICON_BTN, className)}
      onClick={() => {
        void promptInstall().then((outcome) => {
          onOutcome?.(outcome);
        });
      }}
      title={text}
      type="button"
    >
      <MonitorDown aria-hidden="true" className="size-4" />
    </button>
  );
}
