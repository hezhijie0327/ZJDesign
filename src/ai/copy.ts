// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { toast } from "../elements/Toast/toast.ts";
import { copyText } from "../hooks/useCopy.ts";
import { useZjT } from "../i18n/context.tsx";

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
