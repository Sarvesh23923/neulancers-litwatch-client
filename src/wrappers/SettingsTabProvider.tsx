"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// Settings switches its tab via local state, not a route, so Header can't
// read the active tab off the pathname the way it does for every other page
// (see navLabelForPath). This context is the bridge: Settings reports its
// current tab label here on every change, and clears it on unmount, so
// Header's breadcrumb can append it while on the page and drop it everywhere else.
type SettingsTabContextValue = {
  tabLabel: string | null;
  setTabLabel: (label: string | null) => void;
};

const SettingsTabContext = createContext<SettingsTabContextValue | null>(null);

export function SettingsTabProvider({ children }: { children: ReactNode }) {
  const [tabLabel, setTabLabel] = useState<string | null>(null);

  return (
    <SettingsTabContext.Provider value={{ tabLabel, setTabLabel }}>
      {children}
    </SettingsTabContext.Provider>
  );
}

export function useSettingsTab() {
  const ctx = useContext(SettingsTabContext);
  if (!ctx) {
    throw new Error("useSettingsTab must be used within a SettingsTabProvider");
  }
  return ctx;
}
