import {
  CHECK_LIST,
  ELEMENT_TRANSFORMERS,
  TEXT_FORMAT_TRANSFORMERS,
  TEXT_MATCH_TRANSFORMERS,
  type Transformer,
} from "@lexical/markdown";

/** The family markdown transformer set (the lobe-editor subset the theme
 *  speaks): headings, quotes, code fences, lists (+ check lists), links,
 *  and the inline `**bold**` / `*italic*` / `~~strike~~` / `` `code` ``
 *  forms. Shared by the editor surface, the shortcut plugin and the
 *  toolbar's export gate. */
export const ZJ_TRANSFORMERS: readonly Transformer[] = [
  ...ELEMENT_TRANSFORMERS,
  ...TEXT_FORMAT_TRANSFORMERS,
  ...TEXT_MATCH_TRANSFORMERS,
  CHECK_LIST,
];
