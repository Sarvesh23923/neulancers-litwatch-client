import {
  Bell,
  CreditCard,
  FileBarChart2,
  HelpCircle,
  History,
  User,
  type LucideIcon,
} from "lucide-react";

export type SettingsTabKey =
  | "profile"
  | "notify"
  | "billing"
  | "reports"
  | "audit"
  | "help";

export const settingsTabs: { key: SettingsTabKey; label: string; icon: LucideIcon }[] = [
  { key: "profile", label: "Profile", icon: User },
  { key: "notify", label: "Notifications", icon: Bell },
  { key: "billing", label: "Subscription & Billing", icon: CreditCard },
  { key: "reports", label: "Reports & Export", icon: FileBarChart2 },
  { key: "audit", label: "Audit Log", icon: History },
  { key: "help", label: "Help & Support", icon: HelpCircle },
];

export type RegistryEntry = {
  form: string;
  section: string;
  windowDays: number;
  replyIn: string;
  description: string;
};

// reply windows and forms LitWatch computes deadlines from — never inferred by
// the model, so this table is the actual source of truth, not a display copy
export const registry: RegistryEntry[] = [
  { form: "ASMT-10", section: "Section 61", windowDays: 30, replyIn: "ASMT-11", description: "Scrutiny of returns — discrepancy notice" },
  { form: "DRC-01A", section: "Rule 142(1A)", windowDays: 15, replyIn: "DRC-01A Part B", description: "Pre-SCN intimation of tax ascertained" },
  { form: "DRC-01", section: "Section 73 / 74", windowDays: 30, replyIn: "DRC-06", description: "Summary of show cause notice" },
  { form: "DRC-07", section: "Adjudication order", windowDays: 90, replyIn: "APL-01", description: "Summary of order — appeal window" },
  { form: "GSTR-3A", section: "Section 46", windowDays: 15, replyIn: "Pending return", description: "Notice to return defaulter" },
  { form: "ADT-01", section: "Section 65", windowDays: 15, replyIn: "—", description: "Audit notice" },
  { form: "RFD-08", section: "Section 54", windowDays: 15, replyIn: "RFD-09", description: "Refund rejection SCN" },
  { form: "MOV-07", section: "Section 129", windowDays: 7, replyIn: "—", description: "Detention of goods or conveyance" },
  { form: "REG-17", section: "Section 29", windowDays: 7, replyIn: "REG-18", description: "Registration cancellation SCN" },
];

// a 7-day-or-shorter window is the one that catches people out, so it reads red
export function windowTone(windowDays: number) {
  return windowDays <= 7 ? "font-bold text-red" : "text-text";
}
