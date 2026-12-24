import { useEffect } from "react";

import { applyThemeStyle, readThemeStyle } from "../hooks/index.ts";
import { cn } from "../styles/index.ts";

export interface OgCardProps {
  /** Mono eyebrow line above the display title */
  kicker: string;
  /** Large serif brand / site title */
  title: string;
  /** Italic quote / tagline with accent left rule */
  motto: string;
  /** Bottom-left signature (e.g. author uppercase) */
  author: string;
  /** Bottom-right host domain */
  host: string;
  /** Document language attribute on the canvas (defaults to "zh-CN") */
  lang?: string;
  /** Pin light theme while mounted (strips `html.dark`/`.black`, restores on unmount; default true) */
  forceLight?: boolean;
  className?: string;
}

/** Fixed 1200×630 OpenGraph share-card canvas in the warm-paper family voice:
 *  mount on a dedicated noindex `/og/` utility route and screenshot headlessly
 *  to produce `public/og-default.png`. */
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
  useEffect(() => {
    if (!forceLight) {
      return;
    }
    const root = document.documentElement;
    const force = () => root.classList.remove("dark", "black");
    force();
    const observer = new MutationObserver(force);
    observer.observe(root, { attributeFilter: ["class"] });
    return () => {
      observer.disconnect();
      applyThemeStyle(readThemeStyle());
    };
  }, [forceLight]);

  return (
    <div
      className={cn(
        "relative flex h-[630px] w-[1200px] flex-col justify-center bg-paper px-24 font-serif text-ink",
        className,
      )}
      lang={lang}
    >
      <p className="flex items-center gap-3.5 font-mono text-[22px] tracking-[0.28em] text-ink-3">
        <span aria-hidden="true" className="size-3 rounded-full bg-accent-strong" />
        {kicker}
      </p>
      <h1 className="mt-8 text-[108px] font-bold leading-tight tracking-tight">{title}</h1>
      <p className="mt-7 border-l-5 border-accent-strong pl-5 text-[34px] italic text-ink-2">{motto}</p>
      <span className="absolute bottom-[72px] left-24 font-mono text-[22px] tracking-[0.2em] text-ink-3">{author}</span>
      <span className="absolute bottom-[72px] right-24 font-mono text-[26px] text-ink-3">{host}</span>
    </div>
  );
}
