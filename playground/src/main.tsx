import { Component, type ErrorInfo, type ReactNode } from "react";
import { createRoot } from "react-dom/client";

import "./global.css";

import { Toaster } from "@hezhijie0327/zjdesign";
import { App } from "./App.tsx";
import { I18nProvider } from "./lib/i18n.tsx";

declare const __APP_VERSION__: string;

// the installed PWA's offline shell (prod only — dev keeps HMR undisturbed)
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js").catch(() => {
    // offline shell is an enhancement; a blocked registration is fine
  });
}

class ErrorBoundary extends Component<{ children?: ReactNode }, { error: Error | null }> {
  state: { error: Error | null } = { error: null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Boundary:", error.message, info.componentStack?.slice(0, 300));
  }
  render() {
    if (this.state.error) {
      return (
        <pre id="err-display" style={{ padding: 20, color: "red", whiteSpace: "pre-wrap" }}>
          {String(this.state.error?.stack || this.state.error)}
        </pre>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById("root")!).render(
  <I18nProvider>
    <ErrorBoundary>
      <App />
      <Toaster />
    </ErrorBoundary>
  </I18nProvider>,
);
