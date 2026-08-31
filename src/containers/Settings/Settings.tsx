"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Settings as SettingsIcon } from "lucide-react";
import AuditLog from "@/containers/AuditLog";
import HelpSupport from "@/containers/HelpSupport";
import Notifications from "@/containers/Notifications";
import ReportsExport from "@/containers/ReportsExport";
import Subscription from "@/containers/Subscription";
import { useSettingsTab } from "@/wrappers/SettingsTabProvider";
import ProfilePane from "./ProfilePane";
import { settingsTabs, type SettingsTabKey } from "./settingsData";

const panes: Record<SettingsTabKey, React.ComponentType> = {
  profile: ProfilePane,
  notify: () => <Notifications embedded />,
  billing: () => <Subscription embedded />,
  reports: () => <ReportsExport embedded />,
  audit: () => <AuditLog embedded />,
  help: () => <HelpSupport embedded />,
};

export default function Settings() {
  const searchParams = useSearchParams();
  // lets a link from elsewhere (the header's bell icon, say) land straight on
  // a given tab via ?tab=notify — read once at mount, not synced afterward,
  // since tab switches themselves stay local state with no URL change
  const [tab, setTab] = useState<SettingsTabKey>(() => {
    const requested = searchParams.get("tab");
    return settingsTabs.some((option) => option.key === requested)
      ? (requested as SettingsTabKey)
      : "profile";
  });
  const Pane = panes[tab];
  const { setTabLabel } = useSettingsTab();
  const activeLabel = settingsTabs.find((option) => option.key === tab)?.label;

  // keeps Header's breadcrumb in sync with the tab — Settings doesn't route
  // per tab, so the pathname alone can't tell Header which one is active
  useEffect(() => {
    setTabLabel(activeLabel ?? null);
    return () => setTabLabel(null);
  }, [activeLabel, setTabLabel]);

  return (
    <div className="flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5">
      <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
        <div className="flex items-center gap-2 text-[16px] font-bold text-text">
          <SettingsIcon className="h-5 w-5 text-text2" strokeWidth={2} />
          Settings
        </div>
        <p className="mt-1.5 max-w-[720px] text-[12.5px] leading-relaxed text-text2">
          Everything that governs how your practice runs on LitWatch — profile
          and practice details, alerts, plan and billing, exports, and the
          activity trail.
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {settingsTabs.map((option) => (
            <button
              key={option.key}
              type="button"
              onClick={() => setTab(option.key)}
              className={`flex h-8 cursor-pointer items-center gap-1.5 rounded-[10px] border px-3 text-[12px] font-semibold ${
                tab === option.key
                  ? "border-accent bg-accent-dim text-accent"
                  : "border-border bg-surface text-text3 hover:border-accent hover:text-accent"
              }`}
            >
              <option.icon className="h-3.5 w-3.5" strokeWidth={2} />
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
        <Pane />
      </div>
    </div>
  );
}
