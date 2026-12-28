// LobeHub-style live token reference primitives, adapted to ZJDesign's warm paper
// palette, φ scales and optical materials:
//  - SplitTokenCard: left half scoped `.theme-light`, right half scoped `.dark`,
//    always rendering both tiers side by side regardless of the site theme.
//  - ScopePair / ScopeBox: local-scope live UI scenes (light / dark / black OLED)
//    using real library components that read the local custom properties.
//  - Live token value probes (transition-property: none !important so theme
//    transitions never report start-of-transition values) + contrast math.

import { CopyButton } from "@hezhijie0327/zjdesign";
import { cn } from "@hezhijie0327/zjdesign/styles";
import { type ReactNode, useEffect, useState } from "react";
import { useT } from "./i18n.tsx";

export interface Rgba {
  r: number;
  g: number;
  b: number;
  a: number;
}

function clamp255(n: number): number {
  return Math.min(255, Math.max(0, n));
}

function linearToSrgb255(linear: number): number {
  const v = linear <= 0.0031308 ? 12.92 * linear : 1.055 * Math.max(0, linear) ** (1 / 2.4) - 0.055;
  return clamp255(Math.round(v * 255));
}

function parseAlphaToken(raw: string | undefined): number {
  if (!raw) return 1;
  const t = raw.trim();
  if (t.endsWith("%")) return Math.min(1, Math.max(0, Number.parseFloat(t) / 100));
  const n = Number.parseFloat(t);
  return Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 1;
}

/** Parse hex, rgb()/rgba() (comma or space/slash), color(srgb ...), oklab() and oklch() strings. */
export function parseCssColor(input: string): Rgba | null {
  const s = input.trim().toLowerCase();
  if (!s || s.startsWith("var(")) return null;
  if (s === "transparent") return { r: 0, g: 0, b: 0, a: 0 };

  if (s.startsWith("#")) {
    const h = s.slice(1);
    if (!/^[0-9a-f]+$/.test(h)) return null;
    if (h.length === 3 || h.length === 4) {
      const r = Number.parseInt(h[0]! + h[0]!, 16);
      const g = Number.parseInt(h[1]! + h[1]!, 16);
      const b = Number.parseInt(h[2]! + h[2]!, 16);
      const a = h.length === 4 ? Number.parseInt(h[3]! + h[3]!, 16) / 255 : 1;
      return { r, g, b, a };
    }
    if (h.length === 6 || h.length === 8) {
      const r = Number.parseInt(h.slice(0, 2), 16);
      const g = Number.parseInt(h.slice(2, 4), 16);
      const b = Number.parseInt(h.slice(4, 6), 16);
      const a = h.length === 8 ? Number.parseInt(h.slice(6, 8), 16) / 255 : 1;
      return { r, g, b, a };
    }
    return null;
  }

  const fnMatch = /^(rgba?|oklab|oklch|color)\(([^)]*)\)$/.exec(s);
  if (!fnMatch) return null;
  const fn = fnMatch[1]!;
  const body = fnMatch[2]!.replace(/,/g, " ").replace(/\//g, " / ").split(/\s+/).filter(Boolean);
  const slashIdx = body.indexOf("/");
  const nums = slashIdx === -1 ? body : body.slice(0, slashIdx);
  const alpha = parseAlphaToken(slashIdx === -1 ? undefined : body[slashIdx + 1]);

  if (fn === "rgb" || fn === "rgba") {
    if (nums.length < 3) return null;
    const ch = nums.slice(0, 3).map((part) => {
      if (part.endsWith("%")) return clamp255((Number.parseFloat(part) / 100) * 255);
      return clamp255(Number.parseFloat(part));
    });
    if (ch.some((n) => !Number.isFinite(n))) return null;
    return { r: Math.round(ch[0]!), g: Math.round(ch[1]!), b: Math.round(ch[2]!), a: alpha };
  }

  if (fn === "color" && body[0] === "srgb") {
    const vals = body.slice(1, 4).map((part) => Number.parseFloat(part));
    if (vals.length < 3 || vals.some((n) => !Number.isFinite(n))) return null;
    return {
      r: Math.round(clamp255(vals[0]! * 255)),
      g: Math.round(clamp255(vals[1]! * 255)),
      b: Math.round(clamp255(vals[2]! * 255)),
      a: alpha,
    };
  }

  if (fn === "oklab" || fn === "oklch") {
    if (nums.length < 3) return null;
    const L = nums[0]!.endsWith("%") ? Number.parseFloat(nums[0]!) / 100 : Number.parseFloat(nums[0]!);
    let aLab = Number.parseFloat(nums[1]!);
    let bLab = Number.parseFloat(nums[2]!);
    if (fn === "oklch") {
      const c = nums[1]!.endsWith("%") ? Number.parseFloat(nums[1]!) * 0.004 : aLab;
      const h = (Number.parseFloat(nums[2]!) * Math.PI) / 180;
      aLab = c * Math.cos(h);
      bLab = c * Math.sin(h);
    }
    if (!Number.isFinite(L) || !Number.isFinite(aLab) || !Number.isFinite(bLab)) return null;
    const l_ = L + 0.3963377774 * aLab + 0.2158037573 * bLab;
    const m_ = L - 0.1055613458 * aLab - 0.0638541728 * bLab;
    const s_ = L - 0.0894841775 * aLab - 1.291485548 * bLab;
    const l = l_ * l_ * l_;
    const m = m_ * m_ * m_;
    const s3 = s_ * s_ * s_;
    const r = linearToSrgb255(+4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s3);
    const g = linearToSrgb255(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s3);
    const b = linearToSrgb255(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s3);
    return { r, g, b, a: alpha };
  }
  return null;
}

export function formatHexOrRgba(c: Rgba): string {
  if (c.a >= 0.995) {
    const hex = (n: number) => n.toString(16).padStart(2, "0");
    return `#${hex(c.r)}${hex(c.g)}${hex(c.b)}`;
  }
  const rounded = Math.round(c.a * 100) / 100;
  return `rgba(${c.r},${c.g},${c.b},${rounded})`;
}

function channelLum(c: number): number {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

function compositeOver(fg: Rgba, bg: Rgba): Rgba {
  const a = fg.a + bg.a * (1 - fg.a);
  if (a <= 0) return { r: 0, g: 0, b: 0, a: 0 };
  return {
    r: (fg.r * fg.a + bg.r * bg.a * (1 - fg.a)) / a,
    g: (fg.g * fg.a + bg.g * bg.a * (1 - fg.a)) / a,
    b: (fg.b * fg.a + bg.b * bg.a * (1 - fg.a)) / a,
    a,
  };
}

export function contrastRatio(fg: Rgba, bg: Rgba): number {
  const solidFg = fg.a < 1 ? compositeOver(fg, bg) : fg;
  const lum = (c: Rgba) => 0.2126 * channelLum(c.r) + 0.7152 * channelLum(c.g) + 0.0722 * channelLum(c.b);
  const l1 = lum(solidFg);
  const l2 = lum(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export interface LiveColorEntry {
  light: string;
  dark: string;
  contrastLight?: string;
  contrastDark?: string;
}

export type LiveColorMap = Record<string, LiveColorEntry>;

/** Read computed colors inside local .theme-light and .dark scopes (live values). */
export function useLiveColorTokens(varNames: readonly string[], paperBase = true): LiveColorMap {
  const [map, setMap] = useState<LiveColorMap>({});
  const key = [...new Set(varNames)].sort().join("|");

  useEffect(() => {
    if (typeof document === "undefined") return;
    const names = key ? key.split("|") : [];
    const host = document.createElement("div");
    host.setAttribute("aria-hidden", "true");
    host.style.cssText =
      "position:fixed;left:-10000px;top:0;width:16px;height:16px;overflow:hidden;pointer-events:none;visibility:hidden;";
    const lightScope = document.createElement("div");
    lightScope.className = "theme-light";
    const darkScope = document.createElement("div");
    darkScope.className = "dark";
    host.append(lightScope, darkScope);

    const probes: Record<string, { l: HTMLSpanElement; d: HTMLSpanElement }> = {};
    for (const rawName of names) {
      const name = rawName.replace(/^--/, "");
      const l = document.createElement("span");
      const d = document.createElement("span");
      for (const el of [l, d]) {
        el.style.setProperty("transition-property", "none", "important");
        el.style.color = `var(--${name})`;
      }
      lightScope.appendChild(l);
      darkScope.appendChild(d);
      probes[name] = { l, d };
    }

    const paperLightProbe = document.createElement("span");
    const paperDarkProbe = document.createElement("span");
    for (const [scope, p] of [
      [lightScope, paperLightProbe],
      [darkScope, paperDarkProbe],
    ] as const) {
      p.style.setProperty("transition-property", "none", "important");
      p.style.color = "var(--paper)";
      scope.appendChild(p);
    }

    document.body.appendChild(host);
    try {
      const paperLight = parseCssColor(getComputedStyle(paperLightProbe).color);
      const paperDark = parseCssColor(getComputedStyle(paperDarkProbe).color);
      const next: LiveColorMap = {};
      for (const rawName of names) {
        const name = rawName.replace(/^--/, "");
        const pair = probes[name]!;
        const rawL = getComputedStyle(pair.l).getPropertyValue(`--${name}`).trim();
        const rawD = getComputedStyle(pair.d).getPropertyValue(`--${name}`).trim();
        const computedL = getComputedStyle(pair.l).color;
        const computedD = getComputedStyle(pair.d).color;
        const rgbL = parseCssColor(computedL) ?? parseCssColor(rawL);
        const rgbD = parseCssColor(computedD) ?? parseCssColor(rawD);
        const fmt = (rgb: Rgba | null, raw: string) =>
          rgb ? formatHexOrRgba(rgb) : raw && raw.length <= 28 ? raw : "—";
        const entry: LiveColorEntry = {
          light: fmt(rgbL, rawL),
          dark: fmt(rgbD, rawD),
        };
        if (paperBase && rgbL && paperLight) entry.contrastLight = `${contrastRatio(rgbL, paperLight).toFixed(1)}:1`;
        if (paperBase && rgbD && paperDark) entry.contrastDark = `${contrastRatio(rgbD, paperDark).toFixed(1)}:1`;
        next[name] = entry;
      }
      setMap(next);
    } finally {
      host.remove();
    }
  }, [key, paperBase]);

  return map;
}

export interface RawVarMap {
  light: Record<string, string>;
  dark: Record<string, string>;
}

/** Read raw custom property values in .theme-light and .dark scopes (non-color tokens). */
export function useLiveVarStrings(varNames: readonly string[]): RawVarMap {
  const [map, setMap] = useState<RawVarMap>({ light: {}, dark: {} });
  const key = [...new Set(varNames)].sort().join("|");

  useEffect(() => {
    if (typeof document === "undefined") return;
    const names = key ? key.split("|") : [];
    const host = document.createElement("div");
    host.setAttribute("aria-hidden", "true");
    host.style.cssText =
      "position:fixed;left:-10000px;top:0;width:16px;height:16px;overflow:hidden;pointer-events:none;visibility:hidden;";
    const lightScope = document.createElement("div");
    lightScope.className = "theme-light";
    const darkScope = document.createElement("div");
    darkScope.className = "dark";
    host.append(lightScope, darkScope);
    document.body.appendChild(host);
    try {
      const ls = getComputedStyle(lightScope);
      const ds = getComputedStyle(darkScope);
      const light: Record<string, string> = {};
      const dark: Record<string, string> = {};
      for (const rawName of names) {
        const name = rawName.replace(/^--/, "");
        light[name] = ls.getPropertyValue(`--${name}`).trim();
        dark[name] = ds.getPropertyValue(`--${name}`).trim();
      }
      setMap({ light, dark });
    } finally {
      host.remove();
    }
  }, [key]);

  return map;
}

/** Measure resolved px lengths (var() chains like --section-gap calc) in the light scope. */
export function useLiveLengthPx(varNames: readonly string[]): Record<string, number | null> {
  const [px, setPx] = useState<Record<string, number | null>>({});
  const key = [...new Set(varNames)].sort().join("|");

  useEffect(() => {
    if (typeof document === "undefined") return;
    const names = key ? key.split("|") : [];
    const host = document.createElement("div");
    host.setAttribute("aria-hidden", "true");
    host.style.cssText =
      "position:fixed;left:-10000px;top:0;width:16px;height:16px;overflow:hidden;pointer-events:none;visibility:hidden;";
    const scope = document.createElement("div");
    scope.className = "theme-light";
    host.appendChild(scope);
    const probes = names.map((rawName) => {
      const el = document.createElement("div");
      el.style.setProperty("transition-property", "none", "important");
      el.style.height = `var(${rawName.startsWith("--") ? rawName : `--${rawName}`})`;
      scope.appendChild(el);
      return { name: rawName.replace(/^--/, ""), el };
    });
    document.body.appendChild(host);
    try {
      const out: Record<string, number | null> = {};
      for (const p of probes) {
        const h = Number.parseFloat(getComputedStyle(p.el).height);
        out[p.name] = Number.isFinite(h) ? h : null;
      }
      setPx(out);
    } finally {
      host.remove();
    }
  }, [key]);

  return px;
}

export interface SplitTokenCardProps {
  cssVar: string;
  tw?: string;
  role?: string;
  kind?: "swatch" | "text" | "line" | "shadow" | "glass";
  dense?: boolean;
  values?: LiveColorEntry;
  ground?: string;
  showContrast?: boolean;
  valueLabel?: string;
}

/** LobeHub .dt-card pattern for ZJDesign tokens: split light/dark preview + mono meta. */
export function SplitTokenCard({
  cssVar,
  tw,
  role,
  kind = "swatch",
  dense = false,
  values,
  ground,
  showContrast = true,
  valueLabel,
}: SplitTokenCardProps) {
  const { t } = useT();
  const bare = cssVar.replace(/^--/, "");
  const varRef = `var(--${bare})`;
  const same = values && values.light === values.dark;
  const contrastLine =
    values?.contrastLight && values.contrastDark
      ? `L ${values.contrastLight} · D ${values.contrastDark} ${t("docs.contrastOnPaper")}`
      : null;

  const halfPreview = (tier: "light" | "dark") => {
    const fg = tier === "light" ? values?.light : values?.dark;
    if (kind === "text") {
      return (
        <>
          <span className="font-serif text-2xl leading-none font-semibold" style={{ color: varRef }}>
            Aa
          </span>
          <span className="mt-1 block truncate text-xs" style={{ color: varRef }}>
            {fg ?? bare}
          </span>
        </>
      );
    }
    if (kind === "line") {
      return (
        <div className="w-full space-y-2 py-1">
          <div className="rounded-field bg-paper px-2 py-1.5" style={{ border: `1px solid ${varRef}` }}>
            <span className="block h-1.5 w-2/3 rounded-full bg-line" />
          </div>
          <div className="h-px w-full" style={{ background: varRef }} />
        </div>
      );
    }
    if (kind === "shadow") {
      return <div className="h-14 w-full rounded-field bg-surface" style={{ boxShadow: varRef }} />;
    }
    if (kind === "glass") {
      return (
        <div
          className="w-full rounded-field border border-glass-line backdrop-blur-glass backdrop-saturate-125"
          style={{ background: varRef, height: dense ? "2rem" : "3rem" }}
        />
      );
    }
    return (
      <div
        className={cn("w-full rounded-field border border-line/50", dense ? "h-8" : "h-12")}
        style={{ background: varRef }}
      />
    );
  };

  const halfGround = ground ?? (kind === "text" || kind === "line" ? "bg-paper" : "bg-bg");

  return (
    <div
      className="flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-surface"
      data-token-card={bare}
    >
      <div className="grid grid-cols-2">
        <div
          className={cn("theme-light flex min-w-0 flex-col justify-center p-3", halfGround)}
          style={kind === "glass" ? { backgroundImage: TOKEN_GLASS_BACKDROP } : undefined}
        >
          {halfPreview("light")}
        </div>
        <div
          className={cn("dark flex min-w-0 flex-col justify-center border-l border-line/60 p-3", halfGround)}
          style={kind === "glass" ? { backgroundImage: TOKEN_GLASS_BACKDROP } : undefined}
        >
          {halfPreview("dark")}
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 border-t border-line/60 p-3">
        <div className="flex min-w-0 items-center justify-between gap-2">
          <span className="min-w-0 break-all font-mono text-xs font-semibold text-ink">--{bare}</span>
          <CopyButton className="-my-1 size-6 shrink-0" label={t("docs.copyCssVar")} value={varRef} variant="icon" />
        </div>
        {tw ? (
          <div className="min-w-0">
            <code className="inline-block max-w-full break-all rounded-xs bg-surface-2 px-1.5 py-0.5 font-mono text-micro text-ink-2">
              {tw}
            </code>
          </div>
        ) : null}
        {valueLabel ? (
          <p className="font-mono text-xs leading-relaxed tabular-nums text-ink-2">{valueLabel}</p>
        ) : values ? (
          <div className="flex flex-wrap gap-x-2.5 font-mono text-xs leading-relaxed tabular-nums text-ink-2">
            {same ? (
              <span className="whitespace-nowrap">
                {values.light} · {t("docs.bothThemes")}
              </span>
            ) : (
              <>
                <span className="whitespace-nowrap">L {values.light}</span>
                <span className="whitespace-nowrap">D {values.dark}</span>
              </>
            )}
          </div>
        ) : (
          <p className="font-mono text-xs text-ink-3">…</p>
        )}
        {kind === "text" && showContrast && contrastLine ? (
          <p className="font-mono text-micro leading-relaxed tabular-nums text-ink-3">{contrastLine}</p>
        ) : null}
        {role ? <p className="text-xs leading-relaxed text-ink-2">{role}</p> : null}
      </div>
    </div>
  );
}

export type ScopeTier = "light" | "dark" | "black";

export function scopeTierClass(tier: ScopeTier): string {
  return tier === "light" ? "theme-light" : tier === "dark" ? "dark" : "dark black";
}

export function ScopeBox({
  tier,
  label,
  className,
  ground = "bg-bg",
  children,
}: {
  tier: ScopeTier;
  label?: string;
  className?: string;
  ground?: string;
  children: ReactNode;
}) {
  const labelText = label ?? (tier === "light" ? ".theme-light" : tier === "dark" ? ".dark" : ".dark.black");
  return (
    <div
      className={cn(
        scopeTierClass(tier),
        "min-w-0 overflow-hidden rounded-card border border-line p-4 text-ink sm:p-5",
        ground,
        className,
      )}
      data-scope-tier={tier}
      style={tier === "light" ? { colorScheme: "light" } : { colorScheme: "dark" }}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-micro text-ink-3">
        <span>{labelText}</span>
      </div>
      {children}
    </div>
  );
}

export function ScopePair({
  tiers = ["light", "dark"],
  label,
  ground,
  className,
  children,
}: {
  tiers?: readonly ScopeTier[];
  label?: string;
  children: (tier: ScopeTier) => ReactNode;
  ground?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-3",
        tiers.length === 3 ? "md:grid-cols-2 xl:grid-cols-3" : "md:grid-cols-2",
        className,
      )}
    >
      {tiers.map((tier) => (
        <ScopeBox
          className="flex flex-col"
          ground={ground}
          key={tier}
          tier={tier}
          {...(label !== undefined ? { label } : {})}
        >
          <div className="min-w-0 flex-1">{children(tier)}</div>
        </ScopeBox>
      ))}
    </div>
  );
}

export function TokenGrid({
  children,
  dense,
  className,
}: {
  children: ReactNode;
  dense?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-3",
        dense ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-3",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Patterned token-only backdrop behind translucent glass so blur/refraction reads. */
export const TOKEN_GLASS_BACKDROP = [
  "radial-gradient(circle at 18% 24%, color-mix(in oklab, var(--accent-strong) 45%, transparent) 0 26px, transparent 27px)",
  "radial-gradient(circle at 84% 76%, color-mix(in oklab, var(--chart-blue) 30%, transparent) 0 32px, transparent 33px)",
  "repeating-linear-gradient(45deg, color-mix(in oklab, var(--accent) 12%, transparent) 0 5px, transparent 5px 13px)",
].join(", ");
