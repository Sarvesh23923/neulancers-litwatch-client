import {
  BarChart3,
  CalendarClock,
  FileCheck2,
  PieChart,
  Presentation,
  ScrollText,
  type LucideIcon,
} from "lucide-react";

export type Report = {
  name: string;
  description: string;
  formats: string;
  icon: LucideIcon;
};

export const reports: Report[] = [
  {
    name: "Client Meeting Pack",
    description:
      "Every open matter for one client, with exposure, deadlines and current stage. Formatted for a partner to take into a client meeting.",
    formats: "PDF",
    icon: Presentation,
  },
  {
    name: "Practice Exposure Summary",
    description:
      "Total demand across all clients, grouped by risk and by statutory stage.",
    formats: "PDF · Excel",
    icon: BarChart3,
  },
  {
    name: "Deadline Calendar",
    description:
      "Every reply date in the next 90 days, sorted by urgency, with the responsible consultant.",
    formats: "PDF · Excel",
    icon: CalendarClock,
  },
  {
    name: "Notice Register Export",
    description:
      "The full register with all filters applied, for offline review or client circulation.",
    formats: "Excel · CSV",
    icon: ScrollText,
  },
  {
    name: "Filing History",
    description:
      "Replies filed in a period, with ARN, acknowledgement date and turnaround time.",
    formats: "Excel",
    icon: FileCheck2,
  },
  {
    name: "Issue Analysis",
    description:
      "Notices grouped by underlying issue — ITC mismatch, RCM, classification — to show where exposure concentrates.",
    formats: "PDF",
    icon: PieChart,
  },
];

// what a report can be told to carry. Everything but consultant assignment is
// on by default — that one is internal, so it's opt-in for a client-facing pack
export const reportSections: Array<{ label: string; on: boolean }> = [
  { label: "Open matters", on: true },
  { label: "Closed matters", on: true },
  { label: "Demand breakup", on: true },
  { label: "Consultant assignment", on: false },
];
