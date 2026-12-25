// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import { Button } from "../atoms/Button/Button.tsx";
import { IconButton } from "../atoms/IconButton/IconButton.tsx";
import { animateScroll } from "../hooks/animateScroll.ts";
import { useZjT } from "../i18n/context.tsx";
import { cn } from "../styles/cn.ts";
import { PILL, SCROLLBAR_NONE } from "../styles/fragments.ts";
import type { SearchPageData } from "./types.ts";

export function SuggestionsBox({ data, onSearch }: { data: SearchPageData; onSearch: (q: string) => void }) {
  const t = useZjT();
  const stripRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const measure = useCallback(() => {
    const strip = stripRef.current;
    if (!strip) {
      return;
    }
    const maxScroll = strip.scrollWidth - strip.clientWidth;
    setCanLeft(strip.scrollLeft > 2);
    setCanRight(strip.scrollLeft < maxScroll - 2);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-measure when a new query swaps the suggestion set
  useLayoutEffect(() => {
    measure();
  }, [data.suggestions, measure]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  if (data.suggestions.length === 0) {
    return null;
  }

  const page = (direction: -1 | 1) => {
    const strip = stripRef.current;
    if (!strip) {
      return;
    }
    animateScroll(strip, { left: strip.scrollLeft + direction * strip.clientWidth * 0.8 });
  };

  // Persistent 36px mobile / 28px desktop icon buttons so flipping disabled
  // state never shifts the chips.
  return (
    <div className="flex items-center gap-1">
      <IconButton
        className="size-9 sm:size-7"
        disabled={!canLeft}
        label={t("previous_page")}
        onClick={() => {
          page(-1);
        }}
        size="sm"
      >
        <ChevronLeft aria-hidden="true" className="size-3.5" />
      </IconButton>
      <div
        className={cn("flex min-w-0 flex-1 gap-1.5 overflow-x-auto", SCROLLBAR_NONE)}
        onScroll={measure}
        ref={stripRef}
      >
        {data.suggestions.map((suggestion) => (
          <Button
            className={cn(PILL, "shrink-0 gap-1.5 hover:bg-accent-soft hover:text-accent")}
            dir="auto"
            key={suggestion.q}
            onClick={() => {
              onSearch(suggestion.q);
            }}
            variant="bare"
          >
            <Search aria-hidden="true" className="size-3.5 shrink-0 text-ink-3" />
            <span className="max-w-40 truncate">{suggestion.title}</span>
          </Button>
        ))}
      </div>
      <IconButton
        className="size-9 sm:size-7"
        disabled={!canRight}
        label={t("next_page")}
        onClick={() => {
          page(1);
        }}
        size="sm"
      >
        <ChevronRight aria-hidden="true" className="size-3.5" />
      </IconButton>
    </div>
  );
}
