/** On-demand KaTeX stylesheet loader (idempotent): injects `<link rel="stylesheet">`
 *  into `<head>` once when an SPA route navigates to formula-bearing content. */
export function ensureKatexStyles(href = "/katex.min.css"): void {
  if (typeof document === "undefined" || document.querySelector("link[data-katex], style[data-katex]")) {
    return;
  }
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  link.dataset.katex = "true";
  document.head.appendChild(link);
}
