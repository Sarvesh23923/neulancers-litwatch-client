// who or what did the thing — the dot beside the actor is coloured by this,
// so a reader can tell machine work from human decisions at a glance
export type ActorKind = "sync" | "ai" | "system" | "user" | "error";

export type AuditEntry = {
  time: string;
  actor: string;
  action: string;
  detail: string;
  kind: ActorKind;
};

export const auditEntries: AuditEntry[] = [
  {
    time: "26 Jul 08:14",
    actor: "System",
    action: "Portal sync",
    detail: "3 registrations checked · 3 notices retrieved",
    kind: "sync",
  },
  {
    time: "26 Jul 08:14",
    actor: "AI · Sonnet",
    action: "Extraction",
    detail: "MH2024ASMT001 · 14 fields · 2 flagged below threshold",
    kind: "ai",
  },
  {
    time: "26 Jul 08:15",
    actor: "System",
    action: "Validation",
    detail: "GSTIN checksum failed, repaired by constraint · confidence lowered",
    kind: "system",
  },
  {
    time: "26 Jul 08:15",
    actor: "System",
    action: "Deadline computed",
    detail: "MH2024ASMT001 · 30 days from service · due 13 Aug 2026",
    kind: "system",
  },
  {
    time: "25 Jul 16:40",
    actor: "CA Naveen Raj",
    action: "Draft approved",
    detail: "ASMT-11 reply · version 2 · rendered on letterhead",
    kind: "user",
  },
  {
    time: "25 Jul 16:22",
    actor: "CA Naveen Raj",
    action: "Draft edited",
    detail: "Paragraph 2.2 reworded · 46 words changed",
    kind: "user",
  },
  {
    time: "25 Jul 14:08",
    actor: "AI · Sonnet",
    action: "Draft generated",
    detail: "Playbook: ASMT-11 ITC mismatch · 2 statutory citations · 1 gap flagged",
    kind: "ai",
  },
  {
    time: "25 Jul 11:30",
    actor: "CA Naveen Raj",
    action: "Field corrected",
    detail: "Tax demanded ₹28,40,000 → ₹24,80,000 · portal figure accepted",
    kind: "user",
  },
  {
    time: "23 Jul 09:12",
    actor: "CA Naveen Raj",
    action: "Filing recorded",
    detail: "MH2023DRC001 · ARN AD270726001284K · matter closed",
    kind: "user",
  },
  {
    time: "22 Jul 08:11",
    actor: "System",
    action: "Authorisation granted",
    detail: "29AABCM4321K1Z9 · valid to 22 Aug 2026",
    kind: "system",
  },
  {
    time: "20 Jul 08:10",
    actor: "System",
    action: "Sync failed",
    detail: "07AABCM4321K1Z7 · taxpayer authorisation lapsed",
    kind: "error",
  },
  {
    time: "18 Jul 15:02",
    actor: "CA Naveen Raj",
    action: "Registry updated",
    detail: "Version 2026.07 applied · 2 reply windows revised",
    kind: "user",
  },
];

const actorDots: Record<ActorKind, string> = {
  sync: "bg-accent",
  ai: "bg-purple",
  system: "bg-text3",
  user: "bg-green",
  error: "bg-red",
};

export function actorDot(kind: ActorKind) {
  return actorDots[kind];
}
