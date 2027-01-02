import type { ReactNode } from "react";
import { cn } from "../../styles/cn.ts";
import { ICON_TILE_SOFT } from "../../styles/fragments.ts";

export interface FeaturesProps {
  items: readonly { icon?: ReactNode; title: ReactNode; description?: ReactNode }[];
  columns?: 2 | 3 | 4;
  className?: string;
}

const objectIds = new WeakMap<object, number>();
let nextObjectId = 0;

function objectKey(obj: object): string {
  let id = objectIds.get(obj);
  if (id === undefined) {
    id = ++nextObjectId;
    objectIds.set(obj, id);
  }
  return `obj:${id}`;
}

/** Features: the icon feature row — disc, title, one muted line. */
export function Features({ items, columns = 3, className }: FeaturesProps) {
  const cols =
    columns === 2
      ? "@sm:grid-cols-2"
      : columns === 4
        ? "@sm:grid-cols-2 @lg:grid-cols-4"
        : "@sm:grid-cols-2 @lg:grid-cols-3";
  const keyCounts = new Map<string, number>();
  const keyedItems = items.map((item) => {
    const base = typeof item.title === "string" ? `title:${item.title}` : objectKey(item);
    const n = (keyCounts.get(base) ?? 0) + 1;
    keyCounts.set(base, n);
    return { item, key: n === 1 ? base : `${base}#${n}` };
  });
  return (
    // container-keyed: the brick grid embeds in drawers/split panes where a
    // viewport breakpoint lies about the room it actually has. `@container`
    // MUST sit on an outer wrapper — container queries never query the element
    // itself, so putting `@container` and `grid-cols` on one node stayed 1-col.
    <div className="@container w-full min-w-0">
      <div className={cn("grid grid-cols-1 gap-[var(--card-gap)]", cols, className)}>
        {keyedItems.map(({ item, key }) => (
          <div className="min-w-0" key={key}>
            {item.icon ? (
              <div aria-hidden="true" className={cn(ICON_TILE_SOFT, "mb-3 size-10 rounded-field [&>svg]:size-5")}>
                {item.icon}
              </div>
            ) : null}
            <h3 className="font-serif text-base font-bold text-ink">{item.title}</h3>
            {item.description ? <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{item.description}</p> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
