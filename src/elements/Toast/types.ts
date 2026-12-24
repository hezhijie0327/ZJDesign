export interface ToastItem {
  id: number;
  text: string;
  tone: "accent" | "ok" | "warning" | "danger";
  /** Exit phase: the bus keeps the item mounted for the fade-out window
      before unmounting it (the motion contract's exit half). */
  leaving?: boolean;
}
