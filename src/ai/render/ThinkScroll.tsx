// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

// KaTeX typography for the math pipeline (kept on the ./ai module so hosts
// importing ThinkScroll keep the exact same CSS side effect).
import "katex/dist/katex.min.css";

import { ThinkPane } from "../../matter/run/ThinkPane.tsx";

/** ThinkScroll is the exact shared ThinkPane component reference (no fork). */
export const ThinkScroll = ThinkPane;
