"use client";

import SettingRow from "./SettingRow";

const inputClass =
  "w-full max-w-[340px] rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12.5px] text-text outline-none focus:border-accent";

export default function PracticePane() {
  return (
    <div>
      <SettingRow label="Practice name" hint="Printed at the head of every reply.">
        <input
          type="text"
          defaultValue="N. Raj & Associates, Chartered Accountants"
          className={inputClass}
        />
      </SettingRow>

      <SettingRow label="Office address">
        <textarea
          rows={3}
          defaultValue="14, East Main Street, Thanjavur 613001, Tamil Nadu"
          className={`${inputClass} resize-none`}
        />
      </SettingRow>

      <SettingRow
        label="Practice GSTIN"
        hint="Used on the invoices LitWatch raises to you."
      >
        <input
          type="text"
          defaultValue="33ABCPN1234D1Z9"
          className={`${inputClass} font-mono`}
        />
      </SettingRow>

      <SettingRow
        label="Letterhead"
        hint="Approved replies are rendered on this letterhead as a PDF."
      >
        <div className="max-w-[330px] rounded-app border border-border bg-white p-3.5">
          <div className="border-b-[1.5px] border-text pb-2 text-center">
            <div className="text-[14px] font-bold text-text">
              N. Raj &amp; Associates
            </div>
            <div className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-text3">
              Chartered Accountants
            </div>
            <div className="mt-1 text-[9.5px] text-text3">
              14, East Main Street, Thanjavur 613001 · M. No. 228841
            </div>
          </div>
          <div className="pt-2.5 text-[10.5px] text-text3">
            Reply text begins here…
          </div>
        </div>
        <button
          type="button"
          className="mt-2.5 h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
        >
          Edit letterhead
        </button>
      </SettingRow>
    </div>
  );
}
