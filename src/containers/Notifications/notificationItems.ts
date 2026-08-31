import {
  Activity,
  CalendarClock,
  ClipboardCheck,
  Plug,
  PenLine,
  CheckCircle2,
  CircleAlert,
  Settings as SettingsIcon,
  type LucideIcon,
} from "lucide-react";

export type NotificationKind =
  | "deadline"
  | "sync"
  | "review"
  | "consent"
  | "draft"
  | "filed"
  | "error"
  | "system";

export type Notification = {
  id: string;
  title: string;
  detail: string;
  time: string;
  kind: NotificationKind;
  unread?: boolean;
};

export const notifications: Notification[] = [
  {
    id: "deadline-mov07",
    title: "Deadline in 3 days",
    detail: "MOV-07 detention · Mahindra Agri · reply due 29 Jul",
    time: "2h ago",
    kind: "deadline",
    unread: true,
  },
  {
    id: "sync-morning",
    title: "3 notices retrieved",
    detail: "Morning portal sync brought in 3 new notices across 2 registrations",
    time: "6h ago",
    kind: "sync",
    unread: true,
  },
  {
    id: "review-drc01",
    title: "Extraction needs review",
    detail: "DRC-01 · Tata Chemicals · scan quality poor, 3 fields flagged",
    time: "6h ago",
    kind: "review",
    unread: true,
  },
  {
    id: "consent-24aabcm",
    title: "Authorisation expiring",
    detail: "24AABCM4321K1Z3 · re-authorise before 29 Jul or retrieval pauses",
    time: "1d ago",
    kind: "consent",
  },
  {
    id: "draft-asmt11",
    title: "Draft ready for approval",
    detail: "ASMT-11 reply · Mahindra Agri · generated and verified",
    time: "1d ago",
    kind: "draft",
  },
  {
    id: "filed-drc06",
    title: "Acknowledgement received",
    detail: "DRC-06 filed 22 Jul · ARN AD270726001284K · matter closed",
    time: "3d ago",
    kind: "filed",
  },
  {
    id: "error-07aabcm",
    title: "Sync failed",
    detail: "07AABCM4321K1Z7 · taxpayer authorisation has lapsed",
    time: "4d ago",
    kind: "error",
  },
  {
    id: "system-registry",
    title: "Registry updated",
    detail: "Statutory registry moved to version 2026.07 · 2 windows revised",
    time: "1w ago",
    kind: "system",
  },
];

// glyph + tint per kind, so the icon tile reads as the same language as the
// rest of the app (red for statutory pressure, gold for something needing a
// decision, green for a matter that closed itself)
const kindIcons: Record<NotificationKind, { icon: LucideIcon; tone: string }> = {
  deadline: { icon: CalendarClock, tone: "bg-red/10 text-red" },
  sync: { icon: Activity, tone: "bg-accent-dim text-accent" },
  review: { icon: ClipboardCheck, tone: "bg-gold/10 text-gold" },
  consent: { icon: Plug, tone: "bg-gold/10 text-gold" },
  draft: { icon: PenLine, tone: "bg-accent-dim text-accent" },
  filed: { icon: CheckCircle2, tone: "bg-green/10 text-green" },
  error: { icon: CircleAlert, tone: "bg-red/10 text-red" },
  system: { icon: SettingsIcon, tone: "bg-surface2 text-text3" },
};

export function notificationIcon(kind: NotificationKind) {
  return kindIcons[kind];
}

// what the practice gets told about, and when — the read-only summary beside
// the feed. The switches themselves live on Settings' Notifications tab.
export const alertRules: Array<[string, string]> = [
  ["Deadline reminders", "15, 7, 3 and 1 days before, then daily once overdue"],
  ["Short-window notices", "Detention and registration matters alert the moment they arrive"],
  ["Portal sync", "New notices retrieved, and any run that could not complete"],
  ["Authorisation expiry", "A week before a registration stops syncing"],
  ["Review needed", "When extraction confidence falls below your threshold"],
  ["Drafts and approvals", "When a reply is ready for you to review"],
];
