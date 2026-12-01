import { createRoot } from "react-dom/client";

import "./global.css";

import { Toaster } from "@hezhijie0327/zjdesign";
import { App } from "./App.tsx";
import { I18nProvider } from "./lib/i18n.tsx";

declare const __APP_VERSION__: string;

createRoot(document.getElementById("root")!).render(
  <I18nProvider>
    <App />
    <Toaster />
  </I18nProvider>,
);
