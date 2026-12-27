import { Check, CircleAlert, Hourglass, Minus } from "lucide-react";

import { Spinner } from "../../atoms/Spinner/Spinner.tsx";
import type { CallRowStatus } from "./CallRow.tsx";

/** The row-leading status mark: the pending `Spinner`, the settled check,
 *  the interrupted/duplicate minus, the held-for-approval hourglass, the
 *  error alert. Kept exported for barrel compatibility (parent unexports). */
export function CallStatusIcon({ status }: { status: CallRowStatus }) {
  return status === "pending" ? (
    <Spinner className="shrink-0" size={3} />
  ) : status === "ok" ? (
    <Check aria-hidden="true" className="size-3 shrink-0 text-ok" />
  ) : status === "approval" ? (
    <Hourglass aria-hidden="true" className="size-3 shrink-0" />
  ) : status === "interrupted" || status === "duplicate" ? (
    <Minus aria-hidden="true" className="size-3 shrink-0" />
  ) : (
    <CircleAlert aria-hidden="true" className="size-3 shrink-0 text-danger" />
  );
}
