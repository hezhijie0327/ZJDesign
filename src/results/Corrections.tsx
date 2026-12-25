import { Search } from "lucide-react";
import { Button } from "../atoms/Button/Button.tsx";
import { useZjT } from "../i18n/context.tsx";
import { CHIP_ACCENT_SOFT } from "../styles/fragments.ts";
import type { SearchPageData } from "./types.ts";

export function Corrections({ data, onSearch }: { data: SearchPageData; onSearch: (q: string) => void }) {
  const t = useZjT();
  if (data.corrections.length === 0) {
    return null;
  }
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      <span className="text-ink-3">{t("try_searching_for")}</span>
      {data.corrections.map((correction) => (
        <Button
          className={CHIP_ACCENT_SOFT}
          dir="auto"
          key={correction.q}
          onClick={() => {
            onSearch(correction.q);
          }}
          variant="bare"
        >
          <Search aria-hidden="true" className="size-3.5 shrink-0" />
          {correction.title}
        </Button>
      ))}
    </div>
  );
}
