"use client";

import Badge from "@/components/ui/Badge";
import SettingRow from "./SettingRow";

const selectClass =
  "w-full max-w-[340px] rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12.5px] text-text outline-none focus:border-accent";

const dangerButtonClass =
  "h-7 cursor-pointer rounded-[5px] border border-red/30 bg-surface px-2.5 text-[11px] text-red hover:bg-red/5";

export default function DataPrivacyPane() {
  return (
    <div>
      <SettingRow
        label="Where the data sits"
        hint="This practice has its own database in the Mumbai region. Nothing is shared with another practice."
      >
        <Badge tone="bg-azure/10 text-azure">India · ap-south-1</Badge>
      </SettingRow>

      <SettingRow
        label="Retention"
        hint="Notices, replies and the event record are kept in line with professional record-keeping obligations."
      >
        <select className={selectClass} defaultValue="7">
          <option value="7">7 years — recommended</option>
          <option value="10">10 years</option>
        </select>
      </SettingRow>

      <SettingRow
        label="Export everything"
        hint="All notices, drafts, documents and the append-only event record as a single archive."
      >
        <button
          type="button"
          className="h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
        >
          Request export
        </button>
      </SettingRow>

      <SettingRow
        label="Withdraw portal access"
        hint="Revokes every GSTIN authorisation at once. Retrieval stops immediately; nothing already in the register is deleted."
      >
        <button type="button" className={dangerButtonClass}>
          Withdraw all
        </button>
      </SettingRow>

      <SettingRow
        label="Delete the account"
        hint="Removes the practice database and every document. This cannot be undone."
      >
        <button type="button" className={dangerButtonClass}>
          Delete account
        </button>
      </SettingRow>
    </div>
  );
}
