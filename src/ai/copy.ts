// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { toast } from "../components/Toast/index.ts";
import { copyText } from "../hooks/index.ts";
import { useZjT } from "../i18n/index.ts";

/** React flavour of the copy idiom: write through the package copyText +
    the shared green "Copied" toast so copy feedback stays consistent. */
export function useCopyToast(): (value: string) => void {
  const t = useZjT();
  return (value: string) => {
    void copyText(value)
      .then(() => {
        toast(t("copy.copied"), "ok");
      })
      .catch(() => {});
  };
}
