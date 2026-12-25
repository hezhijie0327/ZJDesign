// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

/** The WCAG high-contrast dual-theme pair — the ONE shiki palette for the
 *  family, runtime (`CodeCard`) and build-time (`createCodeHighlighter`)
 *  alike. Plain `github-dark` fails the 4.5:1 comment-token floor; the
 *  high-contrast variants clear it on every tier. */
export const SHIKI_LIGHT = "github-light-high-contrast";
export const SHIKI_DARK = "github-dark-high-contrast";

/** The highlight languages the family teaches (the ZJBlog whitelist). A
 *  fence outside the list degrades to the plain block — a new language
 *  joins here first. Lives beside the shared theme pair so `shiki.ts` and
 *  `CodeCard.tsx` share ONE list without an import cycle. */
export const CODE_LANGS = [
  "bash",
  "shell",
  "typescript",
  "ts",
  "javascript",
  "js",
  "python",
  "yaml",
  "go",
  "dockerfile",
  "json",
  "toml",
  "ini",
  "css",
  "batch",
  "sql",
  "rust",
  "java",
  "c",
  "cpp",
  "text",
] as const;
