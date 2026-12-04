import type { ReactNode } from "react";
import { Tape } from "../../paper/index.ts";
import { cn, EYEBROW, META, PAPER_STRIP, STRIP_PAPER } from "../../styles/index.ts";

export interface SectionHeadingProps {
  /** Anchor id (scroll-margin applied) */
  id?: string;
  /** Mono index / eyebrow ("01") — the gold-brown number */
  eyebrow?: string;
  /** Heading text (localized) */
  title: ReactNode;
  /** Small English eyebrow (mono; an accent in the zh UI, duplicated in the
   *  en UI — pass empty to hide) */
  en?: string;
  /** Right-side hint (a count, a meta line) */
  hint?: ReactNode;
  /** 1 = the page title (h1, black weight), 2 = a section heading (default) */
  level?: 1 | 2;
  /** Element to render; defaults to the heading matching level — keeps the
   *  visual recipe while moving the semantic level (a block nested under
   *  the page's own h2 renders its sections as h3; a decorative title
   *  renders as plain text) */
  as?: "h1" | "h2" | "h3" | "p";
  /** "rule" (default) runs a hairline to the edge (the showcase rhythm);
   *  "plain" is the list-page heading block (no rule, baseline-aligned) */
  variant?: "rule" | "plain";
  className?: string;
}

/** Section heading, two family rhythms: the rule variant (mono index +
 *  serif title + hairline running to the edge) and the plain variant (the
 *  ZJBlog list-page heading block with the optional English eyebrow and a
 *  right-side hint). */
export function SectionHeading({
  id,
  eyebrow,
  title,
  en,
  hint,
  level = 2,
  as,
  variant = "rule",
  className,
}: SectionHeadingProps) {
  const Heading = as ?? (level === 1 ? "h1" : "h2");

  if (variant === "plain") {
    return (
      <div className={cn("mb-10 flex items-end justify-between gap-4", className)}>
        <div className="flex items-baseline gap-4">
          {eyebrow && <span className="font-mono text-sm font-medium text-accent">{eyebrow}</span>}
          <Heading
            className={
              level === 1
                ? "font-serif text-3xl font-black tracking-tight text-ink sm:text-4xl"
                : "font-serif text-2xl font-semibold tracking-tight text-ink sm:text-3xl"
            }
          >
            {title}
          </Heading>
          {en && <span className={cn(EYEBROW, "hidden sm:inline")}>{en}</span>}
        </div>
        {hint && <span className="font-mono text-xs text-ink-3">{hint}</span>}
      </div>
    );
  }
  return (
    <Heading
      id={id}
      className={cn("mb-5 flex scroll-mt-20 items-baseline gap-3 first:mt-0 mt-[var(--section-gap)]", className)}
    >
      {eyebrow && <span className={META}>{eyebrow}</span>}
      <span className={cn("font-serif font-bold text-ink", level === 1 ? "text-3xl" : "text-xl")}>{title}</span>
      <span className="h-px flex-1 bg-line" />
      {hint && <span className="font-mono text-xs text-ink-3">{hint}</span>}
    </Heading>
  );
}

export interface EmptyStateProps {
  /** Top icon, rendered inside the accent-soft disc */
  icon?: ReactNode;
  /** Eyebrow line above the title (mono, tracked out) */
  eyebrow?: string;
  title?: ReactNode;
  /** The one muted line under the title */
  line?: ReactNode;
  /** Supporting copy under the title (the action slot lives in `action`) */
  children?: ReactNode;
  /** The ONE action slot (buttons/links render centred) */
  action?: ReactNode;
  /** A tertiary hint below the action (smaller, quieter) */
  hint?: ReactNode;
  /** Heading level: h1 for pages whose ONLY heading lives on the note;
   *  the default h2 keeps every other empty state out of the outline race */
  heading?: "h1" | "h2";
  /** Anchor id for the heading (the caller's aria-labelledby target) */
  id?: string;
  /** The import/read progress row (the moments wall's loading notice):
   *  the host-localized label line, the paper progress bar and an
   *  optional cancel strip. */
  progress?: {
    label: ReactNode;
    done: number;
    total: number;
    cancelLabel?: string;
    onCancel?: () => void;
  };
  /** Drop the paper shell (full-page scenes; the shell is supplied by the
   *  caller) */
  bare?: boolean;
  className?: string;
}

/** The family empty state: a torn-edge note paper (`.paper-note`) pinned
 *  by two tape corners — the icon disc, the serif title, one muted line,
 *  ONE action slot and an optional quieter hint. `bare` drops the paper
 *  shell for full-page scenes (404) whose shell the caller supplies. */
export function EmptyState({
  icon: Icon,
  eyebrow,
  title,
  line,
  children,
  action,
  hint,
  progress,
  heading = "h2",
  id,
  bare = false,
  className,
}: EmptyStateProps) {
  const Heading = heading;
  const body = (
    <>
      {Icon ? (
        <span
          aria-hidden="true"
          className="mx-auto grid size-14 place-items-center rounded-full bg-accent-soft text-accent [&>svg]:size-7"
        >
          {Icon}
        </span>
      ) : null}
      {eyebrow ? <p className="mt-3 font-mono text-xs tracking-[0.2em] text-ink-3">{eyebrow}</p> : null}
      <Heading
        className={cn(
          "font-serif font-semibold tracking-tight text-ink",
          heading === "h1" ? "text-3xl font-black sm:text-4xl" : "text-xl",
          (Icon || eyebrow) && "mt-4",
        )}
        id={id}
      >
        {title}
      </Heading>
      {line ? <p className="mt-1.5 text-sm text-ink-2">{line}</p> : null}
      {children ? <div className="mx-auto mt-3 max-w-md text-sm text-ink-2">{children}</div> : null}
      {action ? <div className="mt-5 flex flex-wrap items-center justify-center gap-2">{action}</div> : null}
      {progress ? (
        <div className="mx-auto mt-5 grid w-56 justify-items-center gap-3">
          <p className={META}>{progress.label}</p>
          <div
            aria-valuemax={progress.total}
            aria-valuemin={0}
            aria-valuenow={progress.done}
            className="h-1 w-full overflow-hidden rounded-full bg-surface-2"
            role="progressbar"
          >
            <div
              className="h-full rounded-full bg-accent-strong transition-[width] duration-200"
              style={{ width: `${progress.total ? Math.round((progress.done / progress.total) * 100) : 0}%` }}
            />
          </div>
          {progress.cancelLabel && progress.onCancel ? (
            <button className={cn(PAPER_STRIP, STRIP_PAPER)} onClick={progress.onCancel} type="button">
              {progress.cancelLabel}
            </button>
          ) : null}
        </div>
      ) : null}
      {hint ? <p className="mt-3 text-[13px] text-ink-3">{hint}</p> : null}
    </>
  );
  if (bare) {
    return <div className={cn("text-center", className)}>{body}</div>;
  }
  return (
    <div className={cn("mx-auto max-w-lg py-10 animate-fade-up", className)}>
      {/* the micro-tilt wraps the note; the tape is a SIBLING of the
          clipped element (§7), tilts fixed — never random */}
      <div className="-rotate-[0.35deg]">
        <Tape className="w-24 bg-accent-soft/80" corner="start" seed="notice-a" />
        <Tape className="w-20 bg-accent-soft/60" corner="end" seed="notice-b" />
        <div className="paper-note px-6 py-8 text-center">{body}</div>
      </div>
    </div>
  );
}
