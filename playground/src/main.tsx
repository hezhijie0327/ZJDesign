import { Component, type ErrorInfo, type ReactNode } from "react";
import { createRoot } from "react-dom/client";

import "./global.css";

import { Toaster } from "@hezhijie0327/zjdesign";
import { App } from "./App.tsx";
import { I18nProvider } from "./lib/i18n.tsx";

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
  componentDidMount() {
    window.addEventListener("hashchange", this.onHashReset);
  }
  componentWillUnmount() {
    window.removeEventListener("hashchange", this.onHashReset);
  }
  onHashReset = () => {
    if (this.state.error) this.setState({ error: null });
  };
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Boundary:", error.message, info.componentStack?.slice(0, 300));
  }
  render() {
    if (this.state.error) {
      return (
        <div className="mx-auto my-10 max-w-3xl rounded-card border border-danger/50 bg-danger-soft p-5 text-danger">
          <p className="font-serif text-lg font-semibold">Playground render error</p>
          <pre id="err-display" className="mt-3 overflow-x-auto font-mono text-xs whitespace-pre-wrap">
            {String(this.state.error?.stack || this.state.error)}
          </pre>
        </div>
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
