import { MonitorDown } from "lucide-react";
import { useEffect, useState } from "react";

import { IconButton } from "../../atoms/IconButton/IconButton.tsx";
import { promptInstall, watchPwaInstall } from "../../hooks/usePwaInstall.ts";
import { useZjT } from "../../i18n/context.tsx";

export interface InstallAppButtonProps {
  /** Accessible label & tooltip (defaults to package i18n catalog) */
  label?: string;
  /** Optional callback receiving the prompt outcome ("accepted" | "dismissed" | "unavailable") */
  onOutcome?: (outcome: "accepted" | "dismissed" | "unavailable") => void;
  className?: string;
}

/** PWA "Install App" icon button (`IconButton` atom) driven by
 *  beforeinstallprompt (DESIGN.md §18). Starts hidden until after mount so
 *  prerendered / SSR pages never mismatch hydration; iOS Safari never
 *  dispatches the event so the button stays absent. */
export function InstallAppButton({ label, onOutcome, className }: InstallAppButtonProps) {
  const t = useZjT();
  const [available, setAvailable] = useState(false);
  useEffect(() => watchPwaInstall(setAvailable), []);
  if (!available) {
    return null;
  }
  const text = label ?? t("nav.installApp");
  return (
    <IconButton
      label={text}
      className={className}
      onClick={() => {
        void promptInstall().then((outcome) => {
          onOutcome?.(outcome);
        });
      }}
    >
      <MonitorDown aria-hidden="true" className="size-4" />
    </IconButton>
  );
}
