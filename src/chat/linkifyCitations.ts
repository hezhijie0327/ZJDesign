import { linkifyCitations as linkifyShared } from "../lib/citations.ts";
import type { ChatConversationCitation } from "./types.ts";

/** Rewrite `[n]` / `[1,2]` citation groups into `[n](#cite-n)` markdown links
 *  via the shared fence/inline-code/escape/link-safe scanner in `src/lib/citations.ts`.
 *  Gated on a non-empty `citations` array (chat contract). */
export function linkifyCitations(markdown: string, citations?: readonly ChatConversationCitation[]): string {
  if (!citations || citations.length === 0 || !markdown) return markdown;
  return linkifyShared(markdown);
}
