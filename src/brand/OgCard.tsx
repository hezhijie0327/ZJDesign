import { cn } from "../styles/cn.ts";

export interface OgCardProps {
  /** Mono eyebrow line above the display title */
  kicker: string;
  /** Large serif brand / site title */
  title: string;
  /** Quote / tagline with accent left rule (upright serif — CJK-safe) */
  motto: string;
  /** Bottom-left signature (e.g. author uppercase) */
  author: string;
  /** Bottom-right host domain */
  host: string;
  /** Document language attribute on the canvas (defaults to "zh-CN") */
  lang?: string;
  /** Local light counter-scope via `.theme-light` on this card root ONLY (never
   *  touches `<html>` classes or global theme state; default true) */
  forceLight?: boolean;
  className?: string;
}

/** Fixed 1200×630 OpenGraph share-card canvas in the warm-paper family voice:
 *  mount on a dedicated noindex `/og/` utility route and screenshot headlessly
 *  to produce `public/og-default.png`. Light pinning is purely local
 *  (`.theme-light` restates every light token + color-scheme on the subtree),
 *  so mounting an `OgCard` inside a dark/black page never fights global theme
 *  observers or other mounted consumers. */
export function OgCard({
  kicker,
  title,
  motto,
  author,
  host,
  lang = "zh-CN",
  forceLight = true,
  className,
}: OgCardProps) {
  return (
    <div
      data-og-card
      className={cn(
        forceLight && "theme-light",
        "relative flex h-[630px] w-[1200px] flex-col justify-center bg-paper px-24 font-serif text-ink",
        className,
      )}
      lang={lang}
    >
      <p className="flex items-center gap-3.5 font-mono text-og-meta tracking-[0.28em] text-ink-3">
        <span aria-hidden="true" className="size-3 rounded-full bg-accent-strong" />
        {kicker}
      </p>
      <h1 className="mt-8 text-og-title font-bold leading-tight tracking-tight">{title}</h1>
      <p className="mt-7 border-l-5 border-accent-strong pl-5 text-og-motto text-ink-2">{motto}</p>
      <span className="absolute bottom-[72px] left-24 font-mono text-og-meta tracking-[0.2em] text-ink-3">
        {author}
      </span>
      <span className="absolute bottom-[72px] right-24 font-mono text-og-host text-ink-3">{host}</span>
    </div>
  );
}
