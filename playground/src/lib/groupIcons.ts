import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Blocks,
  BookOpen,
  Bot,
  ChartNoAxesCombined,
  Compass,
  Image,
  Keyboard,
  Languages,
  LayoutGrid,
  LayoutTemplate,
  Lock,
  MessageSquare,
  Palette,
  Printer,
  Shapes,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Stamp,
  Table2,
} from "lucide-react";
import type { NavRole, TaskCategoryId } from "./taxonomy.ts";

/** One consistent glyph per registry group (sidebar, home cards, palette). */
export const GROUP_ICONS: Record<string, LucideIcon> = {
  tokens: Palette,
  i18n: Languages,
  atoms: Shapes,
  controls: SlidersHorizontal,
  navigation: Compass,
  data: Table2,
  charts: BarChart3,
  feedback: MessageSquare,
  markdown: BookOpen,
  scenes: LayoutTemplate,
  ai: ChartNoAxesCombined,
  paper: Stamp,
  results: LayoutGrid,
  media: Image,
  layout: LayoutTemplate,
  print: Printer,
  "virtual-input": Keyboard,
  crypto: Lock,
  brand: ShieldCheck,
};

/** One consistent glyph per user-task category (category accordions & directory cards). */
export const CATEGORY_ICONS: Record<TaskCategoryId, LucideIcon> = {
  general: Shapes,
  "forms-input": SlidersHorizontal,
  "navigation-layout": Compass,
  "data-display": Table2,
  "charts-visualization": BarChart3,
  "feedback-overlays": MessageSquare,
  "paper-editorial": BookOpen,
  "media-devices": Image,
  "ai-conversation": Bot,
  "scenes-integration": Blocks,
};

/** Section glyphs for non-component navigation roles. */
export const ROLE_ICONS: Record<NavRole, LucideIcon> = {
  component: Shapes,
  "design-token": Palette,
  skill: Sparkles,
};
