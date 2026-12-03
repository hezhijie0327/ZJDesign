// SPDX-License-Identifier: Apache-2.0 WITH Commons-Clause-1.0

import { createContext, type ReactNode, useContext } from "react";

/** The results domain's settings seam: the fields the presentation reads
    from the host's settings store, provided once around the results area
    (the CacheUrlProvider pattern — React context, no global state). */
export interface ResultsSettings {
  /** open result links in a new tab (upstream results_on_new_tab) */
  resultsOnNewTab: boolean;
}

const ResultsSettingsContext = createContext<ResultsSettings>({ resultsOnNewTab: false });

export function ResultsSettingsProvider({ settings, children }: { settings: ResultsSettings; children: ReactNode }) {
  return <ResultsSettingsContext.Provider value={settings}>{children}</ResultsSettingsContext.Provider>;
}

export function useResultsSettings(): ResultsSettings {
  return useContext(ResultsSettingsContext);
}
