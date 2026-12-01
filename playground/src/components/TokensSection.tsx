import { CARD } from "@hezhijie0327/zjdesign/styles";
import { useMemo } from "react";

const TOKENS = [
  { name: "bg", light: "#faf9f6", dark: "#1b1a18", black: "#000000" },
  { name: "surface", light: "#ffffff", dark: "#232120", black: "#0b0b0c" },
  { name: "surface-2", light: "#f1efe8", dark: "#2c2a27", black: "#161617" },
  { name: "line", light: "#e6e2d7", dark: "#38342f", black: "#242426" },
  { name: "ink", light: "#201d17", dark: "#eceae4", black: "#ececec" },
  { name: "ink-2", light: "#6b675c", dark: "#a8a399", black: "#9a9a9a" },
  { name: "ink-3", light: "#716c61", dark: "#9b958a", black: "#828282" },
  { name: "accent", light: "#8c6800", dark: "#fec843", black: "#fec843" },
  { name: "accent-strong", light: "#f5c84c", dark: "#fec843", black: "#fec843" },
  { name: "accent-soft", light: "#faf0cf", dark: "#3a3320", black: "#292413" },
  { name: "danger", light: "#dc2626", dark: "#f87171", black: "#f87171" },
  { name: "warning", light: "#b45309", dark: "#fbbf24", black: "#fbbf24" },
  { name: "ok", light: "#15803d", dark: "#4ade80", black: "#4ade80" },
] as const;

/** The design-token color scales across the three palette tiers. */
export function TokensSection() {
  const swatches = useMemo(() => TOKENS, []);
  return (
    <section className={CARD} style={{ padding: "1.25rem" }}>
      <h3 className="mb-4 text-sm font-semibold text-ink">Design Tokens</h3>
      <div className="overflow-x-auto rounded-2xl border border-line bg-surface shadow-card">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-line/70">
              <th className="px-4 py-2.5 font-mono text-xs text-ink-3">token</th>
              <th className="px-4 py-2.5 font-mono text-xs text-ink-3">light</th>
              <th className="px-4 py-2.5 font-mono text-xs text-ink-3">dark</th>
              <th className="px-4 py-2.5 font-mono text-xs text-ink-3">black</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line/70">
            {swatches.map((token) => (
              <tr key={token.name}>
                <td className="px-4 py-2.5 font-mono text-xs text-ink">--{token.name}</td>
                <td className="px-4 py-2.5">
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="inline-block size-4 rounded border border-line"
                      style={{ background: token.light }}
                    />
                    <span className="font-mono text-xs text-ink-2">{token.light}</span>
                  </span>
                </td>
                <td className="px-4 py-2.5">
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="inline-block size-4 rounded border border-line"
                      style={{ background: token.dark }}
                    />
                    <span className="font-mono text-xs text-ink-2">{token.dark}</span>
                  </span>
                </td>
                <td className="px-4 py-2.5">
                  <span className="inline-flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="inline-block size-4 rounded border border-line"
                      style={{ background: token.black }}
                    />
                    <span className="font-mono text-xs text-ink-2">{token.black}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
