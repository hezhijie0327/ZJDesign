import { $isCodeNode, CodeNode } from "@lexical/code";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { $getNearestNodeOfType } from "@lexical/utils";
import { $getSelection, $isRangeSelection } from "lexical";
import { useEffect, useState } from "react";

import { Select } from "../../components/Select/index.ts";
import { useZjT } from "../../i18n/index.ts";

/** The code-block language palette (the family whitelist's superset — a
 *  language outside the list still exports verbatim). */
export const CODE_LANGUAGES = [
  "typescript",
  "javascript",
  "python",
  "go",
  "rust",
  "java",
  "c",
  "cpp",
  "csharp",
  "bash",
  "shell",
  "sql",
  "yaml",
  "json",
  "toml",
  "css",
  "html",
  "markdown",
  "dockerfile",
  "text",
] as const;

/** CodeLanguageSelect: shown by the toolbar while the caret sits in a
 *  code block — sets the CodeNode's language (drives highlighting). */
export function CodeLanguageSelect() {
  const [editor] = useLexicalComposerContext();
  const [lang, setLang] = useState<string>("typescript");
  const [inCode, setInCode] = useState(false);
  const t = useZjT();
  useEffect(() => {
    return editor.registerUpdateListener(({ editorState }) => {
      editorState.read(() => {
        const selection = $getSelection();
        if (!$isRangeSelection(selection)) return;
        const anchor = selection.anchor.getNode();
        const codeNode = $isCodeNode(anchor) ? anchor : $getNearestNodeOfType(anchor, CodeNode);
        setInCode(Boolean(codeNode));
        if (codeNode) setLang(codeNode.getLanguage() ?? "text");
      });
    });
  }, [editor]);
  if (!inCode) return null;
  return (
    <Select
      className="h-7 w-28 min-w-28 rounded-md text-xs"
      label={t("editor.language")}
      onValueChange={(next) => {
        setLang(next);
        editor.update(() => {
          const selection = $getSelection();
          if (!$isRangeSelection(selection)) return;
          const anchor = selection.anchor.getNode();
          const codeNode = $isCodeNode(anchor) ? anchor : $getNearestNodeOfType(anchor, CodeNode);
          if (codeNode) codeNode.setLanguage(next);
        });
      }}
      options={CODE_LANGUAGES.map((value) => ({ value, label: value }))}
      value={lang}
    />
  );
}
