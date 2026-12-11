// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The family-wide NAME collation: the display names of any sorted list
 *  collate by the ACTIVE UI locale — a zh interface sorts CJK by
 *  pinyin/hanzi (the ICU zh collation), an en interface alphabetically.
 *  The locale is the interface language setting, NEVER the browser's (the
 *  two disagree the moment a user overrides the language). "base"
 *  sensitivity ignores case, numeric orders v2 before v10. */
export function nameCollator(locale: string): (a: string, b: string) => number {
  const collator = new Intl.Collator(locale, { sensitivity: "base", numeric: true });
  return (a, b) => collator.compare(a, b);
}

/** Sort a copy of the list by a display name under the family collation. */
export function sortByName<T>(items: readonly T[], nameOf: (item: T) => string, locale: string): T[] {
  const compare = nameCollator(locale);
  return [...items].sort((a, b) => compare(nameOf(a), nameOf(b)));
}
