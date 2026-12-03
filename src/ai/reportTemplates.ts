// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { FileText, Presentation } from "lucide-react";

/** The locked report/deck ICON split — every template surface draws the
    shape from HERE so a template never changes icon between surfaces.
    (The preset library and the validator stay host-side: their wording
    lives in the host catalogs.) */
export const TEMPLATE_SHAPE_ICONS = { report: FileText, deck: Presentation } as const;
