"use client";

import { useState } from "react";
import SettingRow from "./SettingRow";
import Toggle from "./Toggle";

const selectClass =
  "w-full max-w-[340px] rounded-app border border-border bg-surface px-2.5 py-1.5 text-[12.5px] text-text outline-none focus:border-accent";

export default function AiBehaviourPane() {
  const [draftAutomatically, setDraftAutomatically] = useState(true);
  const [caseLawInDrafts, setCaseLawInDrafts] = useState(false);
  const [learnFromFiledReplies, setLearnFromFiledReplies] = useState(true);

  return (
    <div>
      <div className="mb-4 rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
        <strong className="text-text">
          A chartered accountant approves everything.
        </strong>{" "}
        No reply leaves LitWatch without sign-off, and that cannot be switched
        off.
      </div>

      <SettingRow
        label="Approval before filing"
        hint="Every draft waits for a CA. Fixed by design."
      >
        <Toggle label="Always required" checked locked />
      </SettingRow>

      <SettingRow
        label="Straight-through threshold"
        hint="Above this confidence a notice goes straight to draft. Below it, the field is queued for review first."
      >
        <select className={selectClass} defaultValue="95">
          <option value="95">95% — recommended</option>
          <option value="90">90%</option>
          <option value="98">98% — cautious</option>
        </select>
      </SettingRow>

      <SettingRow
        label="Draft automatically"
        hint="Generate a reply as soon as extraction clears, instead of waiting to be asked."
      >
        <Toggle
          label="Draft on arrival"
          checked={draftAutomatically}
          onChange={setDraftAutomatically}
        />
      </SettingRow>

      <SettingRow
        label="Case law in drafts"
        hint="Off by default. Citations are limited to the statute and circulars LitWatch maintains, so nothing unverifiable reaches a filing."
      >
        <Toggle
          label="Allow curated case law"
          checked={caseLawInDrafts}
          onChange={setCaseLawInDrafts}
        />
      </SettingRow>

      <SettingRow
        label="Learn from filed replies"
        hint="Approved replies become searchable precedent for this practice only. They are never shared outside the account."
      >
        <Toggle
          label="Build the precedent library"
          checked={learnFromFiledReplies}
          onChange={setLearnFromFiledReplies}
        />
        <div className="mt-1.5 text-[11px] text-text3">38 replies indexed</div>
      </SettingRow>
    </div>
  );
}
