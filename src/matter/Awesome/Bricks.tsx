import { Sparkles } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import { CARD, CHIP_ACCENT_SOFT, cn, EYEBROW, TILE_ACTION_DARK } from "../../styles/index.ts";

/** The landing/awesome bricks (lobe's `awesome` tier redrawn onto the
 *  paper): hero, feature grids, showcase cards. Animated WebGL glows
 *  (Aurora/Fluid/Grainient) are deliberately NOT ported — the paper's
 *  physics are deterministic; depth comes from tape, torn edges and the
 *  ruled ground instead. */

/** GridBackground: the ruled-paper page ground (the family's answer to
 *  gradient mesh backgrounds) — faint warm rules behind a hero. */
export function GridBackground({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn("relative", className)}
      style={{
        backgroundImage:
          "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
        backgroundSize: "44px 44px",
        maskImage: "radial-gradient(ellipse 90% 80% at 50% 0%, black 40%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 90% 80% at 50% 0%, black 40%, transparent 100%)",
      }}
    >
      <div className="relative">{children}</div>
    </div>
  );
}

/** Hero: the landing head — eyebrow, big serif title, one lead line, the
 *  action row; the ruled ground rides GridBackground outside. */
export function Hero({
  eyebrow,
  title,
  lead,
  actions,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("py-16 text-center sm:py-24", className)}>
      {eyebrow ? <p className={EYEBROW}>{eyebrow}</p> : null}
      <h1 className="mx-auto mt-4 max-w-3xl font-serif text-4xl font-black leading-tight text-ink sm:text-6xl">
        {title}
      </h1>
      {lead ? <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-2">{lead}</p> : null}
      {actions ? <div className="mt-8 flex flex-wrap items-center justify-center gap-3">{actions}</div> : null}
    </section>
  );
}

/** Features: the icon feature row — disc, title, one muted line. */
export function Features({
  items,
  columns = 3,
  className,
}: {
  items: readonly { icon?: ReactNode; title: ReactNode; description?: ReactNode }[];
  columns?: 2 | 3 | 4;
  className?: string;
}) {
  const cols =
    columns === 2
      ? "@sm:grid-cols-2"
      : columns === 4
        ? "@sm:grid-cols-2 @lg:grid-cols-4"
        : "@sm:grid-cols-2 @lg:grid-cols-3";
  return (
    // container-keyed: the brick grid embeds in drawers/split panes where a
    // viewport breakpoint lies about the room it actually has
    <div className={cn("@container grid gap-[var(--card-gap)]", cols, className)}>
      {items.map((item, i) => (
        <div className="min-w-0" key={i}>
          {item.icon ? (
            <div
              aria-hidden="true"
              className="mb-3 grid size-10 place-items-center rounded-xl bg-accent-soft text-accent [&>svg]:size-5"
            >
              {item.icon}
            </div>
          ) : null}
          <h3 className="font-serif text-base font-bold text-ink">{item.title}</h3>
          {item.description ? <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{item.description}</p> : null}
        </div>
      ))}
    </div>
  );
}

/** FeatureGrid: the Features set inside a section shell with heading. */
export function FeatureGrid({
  heading,
  items,
  columns,
  className,
}: {
  heading?: ReactNode;
  items: readonly { icon?: ReactNode; title: ReactNode; description?: ReactNode }[];
  columns?: 2 | 3 | 4;
  className?: string;
}) {
  return (
    <section className={cn("scroll-mt-24 py-12", className)}>
      {heading ? <h2 className="mb-8 font-serif text-2xl font-black text-ink">{heading}</h2> : null}
      <Features columns={columns} items={items} />
    </section>
  );
}

/** BentoGrid: the asymmetric feature wall — cells span 1/2 columns on a
 *  6-col grid; each cell is a CARD with the caller's content. */
export function BentoGrid({
  cells,
  className,
}: {
  cells: readonly { span?: 1 | 2 | 3; content: ReactNode }[];
  className?: string;
}) {
  return (
    <div className={cn("grid grid-cols-1 gap-[var(--card-gap)] sm:grid-cols-6", className)}>
      {cells.map((cell, i) => (
        <div
          className={cn(
            CARD,
            "p-5",
            cell.span === 2 && "sm:col-span-3",
            cell.span === 3 && "sm:col-span-2",
            !cell.span && "sm:col-span-2",
          )}
          key={i}
        >
          {cell.content}
        </div>
      ))}
    </div>
  );
}

/** SpotlightCard: the hover-follow sheen, paper edition — a soft accent
 *  glow tracking the pointer inside the card (deterministic; disabled
 *  under reduced motion). */
export function SpotlightCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(CARD, "group relative overflow-hidden transition-shadow hover:shadow-pop", className)}
      onPointerMove={(event) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        event.currentTarget.style.setProperty("--spot-x", `${x}px`);
        event.currentTarget.style.setProperty("--spot-y", `${y}px`);
      }}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={
          {
            background:
              "radial-gradient(160px circle at var(--spot-x, 50%) var(--spot-y, 50%), var(--accent-soft), transparent 70%)",
          } as CSSProperties
        }
      />
      <div className="relative">{children}</div>
    </div>
  );
}

/** CodeShowcase: the marketing code panel — a Highlighter face inside a
 *  tilted paper frame (the deterministic micro-tilt). */
export function CodeShowcase({ code, lang = "tsx", className }: { code: string; lang?: string; className?: string }) {
  return (
    <figure className={cn("-rotate-[0.4deg]", className)}>
      <pre
        aria-label={lang}
        className="overflow-x-auto rounded-2xl border border-line bg-code-bg p-5 font-mono text-[13px] leading-relaxed text-code-fg shadow-card"
      >
        <code>{code}</code>
      </pre>
    </figure>
  );
}

/** LogoMarquee: the logo strip — an infinite CSS scroll (paused under
 *  reduced motion). The ONE sanctioned content-conditional loop on a
 *  settled page (DESIGN.md §1); its keyframes live in tokens.css. */
export function LogoMarquee({ logos, className }: { logos: readonly ReactNode[]; className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]",
        className,
      )}
    >
      <div className="flex w-max items-center gap-10 animate-marquee motion-reduce:!translate-x-0">
        {[...logos, ...logos].map((logo, i) => (
          <span aria-hidden={i >= logos.length} className="text-ink-3" key={i}>
            {logo}
          </span>
        ))}
      </div>
    </div>
  );
}

/** InstallBanner: the PWA install strip — icon disc, one line, the action
 *  right; the tape corner marks it as a note. */
export function InstallBanner({
  title,
  description,
  action,
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-accent-soft/60 p-4",
        className,
      )}
    >
      <span aria-hidden="true" className={cn(TILE_ACTION_DARK, "size-9 bg-accent-strong text-accent-contrast")}>
        <Sparkles className="size-4" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-ink">{title}</p>
        {description ? <p className="mt-0.5 text-xs text-ink-2">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

/** AgentSkillCard: the agent capability chip card — skill name, the one
 *  line, the usage count; the accent-soft icon tile. */
export function AgentSkillCard({
  icon,
  name,
  description,
  usage,
  onClick,
  className,
}: {
  icon?: ReactNode;
  name: ReactNode;
  description?: ReactNode;
  usage?: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      className={cn(
        CARD,
        "flex items-start gap-3.5 p-4 text-left transition-shadow",
        onClick && "cursor-pointer hover:shadow-pop",
        className,
      )}
      onClick={onClick}
      type="button"
    >
      <span
        aria-hidden="true"
        className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent [&>svg]:size-4.5"
      >
        {icon ?? <Sparkles />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-ink">{name}</span>
        {description ? <span className="mt-0.5 block truncate text-xs text-ink-2">{description}</span> : null}
        {usage ? <span className={cn(CHIP_ACCENT_SOFT, "mt-2")}>{usage}</span> : null}
      </span>
    </button>
  );
}
