"use client";

import SettingRow from "./SettingRow";

const inputClass =
  "w-full max-w-[340px] rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12.5px] text-text outline-none focus:border-accent";

export default function ProfilePane() {
  return (
    <div>
      <SettingRow
        label="Name"
        hint="Appears on every rendered reply above the membership number."
      >
        <input type="text" defaultValue="CA Naveen Raj" className={inputClass} />
      </SettingRow>

      <SettingRow
        label="ICAI membership number"
        hint="Printed on the letterhead of approved replies."
      >
        <input type="text" defaultValue="228841" className={`${inputClass} font-mono`} />
      </SettingRow>

      <SettingRow
        label="Email"
        hint="Where deadline reminders and the daily digest are sent."
      >
        <input
          type="email"
          defaultValue="to.naveenraj@gmail.com"
          className={inputClass}
        />
      </SettingRow>

      <SettingRow
        label="Mobile"
        hint="Used for WhatsApp reminders when that channel opens."
      >
        <input
          type="text"
          defaultValue="+91 98430 00000"
          className={`${inputClass} font-mono`}
        />
      </SettingRow>

      <SettingRow
        label="Notice inbox"
        hint="Forward a notice to this address and it enters the register with the PDF attached — useful for registrations that are not connected."
      >
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            readOnly
            value="notices.nraj@in.litwatch.app"
            className={`${inputClass} font-mono`}
          />
          <button
            type="button"
            className="h-7 shrink-0 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
          >
            Copy address
          </button>
        </div>
      </SettingRow>

      <div className="mt-4 flex justify-end">
        <button
          type="button"
          className="h-8 cursor-pointer rounded-app bg-accent px-3 text-[11px] font-semibold text-white hover:opacity-90"
        >
          Save changes
        </button>
      </div>
    </div>
  );
}
