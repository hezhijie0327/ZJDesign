// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

// The trusted-content raw-html pass: rehype-raw turns the raw html nodes
// into real elements, the sanitize schema pins the allowed editorial
// subset (the ZJBlog article vocabulary — tables with span attributes,
// native disclosure, the inline tag set, images) and drops the rest
// (script/iframe/style/handlers). Both engines are small — a static
// import keeps the chain simple; only the math pipeline stays lazy.

import { defaultSchema } from "hast-util-sanitize";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";

import type { PluggableList } from "unified";

const schema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames ?? []), "details", "summary", "kbd", "mark", "u"],
  attributes: {
    ...defaultSchema.attributes,
    // the family class hooks survive the sanitizer: the callout family
    // (remarkCallouts' div.callout.callout-<cat> + .callout-title) and the
    // prose chrome classes ride raw html as well
    div: [...(defaultSchema.attributes?.div ?? []), "className", "class"],
    p: [...(defaultSchema.attributes?.p ?? []), "className", "class"],
    summary: [...(defaultSchema.attributes?.summary ?? []), "className", "class"],
    span: [...(defaultSchema.attributes?.span ?? []), "className", "class"],
    // the editorial table vocabulary: span attributes, alignment styles
    th: [...(defaultSchema.attributes?.th ?? []), "colspan", "rowspan", "style"],
    td: [...(defaultSchema.attributes?.td ?? []), "colspan", "rowspan", "style"],
    col: ["span", "style"],
    colgroup: ["span", "style"],
    // the raw-html img carries intrinsic dimensions (CLS discipline)
    img: [...(defaultSchema.attributes?.img ?? []), "width", "height", "decoding", "loading", "src"],
    // disclosure default state + the family classes
    details: ["open", "className", "class"],
  },
};

/** The htmlMode="allow" rehype pass: raw html → sanitized editorial elements.
 *  Run BEFORE the math rehype slot (`rehypeKatex`) — rehypeSanitize traverses
 *  the whole HAST tree, so placing it after math would strip KaTeX's MathML /
 *  `<annotation>` nodes and inline strut styles. */
export const rehypeRawAllow: PluggableList = [rehypeRaw, [rehypeSanitize, schema]];
