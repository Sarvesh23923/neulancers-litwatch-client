"use client";

import { useState } from "react";
import Badge from "@/components/ui/Badge";
import SettingRow from "./SettingRow";
import Toggle from "./Toggle";

const deadlineReminderOptions = [
  "15 days before",
  "7 days before",
  "3 days before",
  "1 day before",
  "Daily once overdue",
];

export default function NotificationsPane() {
  const [reminders, setReminders] = useState<Set<string>>(
    new Set(deadlineReminderOptions)
  );
  const [morningDigest, setMorningDigest] = useState(true);
  const [shortWindowAlerts, setShortWindowAlerts] = useState(true);
  const [consultantCopies, setConsultantCopies] = useState(true);

  const toggleReminder = (option: string) => {
    setReminders((current) => {
      const next = new Set(current);
      if (next.has(option)) next.delete(option);
      else next.add(option);
      return next;
    });
  };

  return (
    <div>
      <SettingRow
        label="Deadline reminders"
        hint="Sent by email for every open matter, counted back from the statutory due date."
      >
        <div className="flex flex-col gap-2.5">
          {deadlineReminderOptions.map((option) => (
            <Toggle
              key={option}
              label={option}
              checked={reminders.has(option)}
              onChange={() => toggleReminder(option)}
            />
          ))}
        </div>
      </SettingRow>

      <SettingRow
        label="Morning digest"
        hint="One email at 08:30 with what the portal sync found and what falls due."
      >
        <Toggle
          label="Send a daily digest"
          checked={morningDigest}
          onChange={setMorningDigest}
        />
      </SettingRow>

      <SettingRow
        label="Short-window alerts"
        hint="Detention and registration matters carry 7-day windows and are alerted the moment they arrive."
      >
        <Toggle
          label="Alert immediately"
          checked={shortWindowAlerts}
          onChange={setShortWindowAlerts}
        />
      </SettingRow>

      <SettingRow
        label="Consultant copies"
        hint="Copy the assigned consultant on reminders for matters in their states."
      >
        <Toggle
          label="Copy the assigned consultant"
          checked={consultantCopies}
          onChange={setConsultantCopies}
        />
      </SettingRow>

      <SettingRow
        label="WhatsApp"
        hint="Not available yet — reminders go by email for now."
      >
        <Badge tone="bg-surface2 text-text3">Coming later</Badge>
      </SettingRow>
    </div>
  );
}
