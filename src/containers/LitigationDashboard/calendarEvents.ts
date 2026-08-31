import { clients } from "@/constants/clients";
import { noticesByClient, TODAY } from "@/constants/notices";

const MONTH_INDEX: Record<string, number> = {
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  May: 4,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

function toIso(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate()
  ).padStart(2, "0")}`;
}

// notice.filed reads "18 Jan 2024" — split by hand rather than `new Date(filed)`
// so the result doesn't depend on the runtime's date-parsing/timezone behaviour
function isoFromFiled(filed: string): string {
  const [day, mon, year] = filed.split(" ");
  return `${year}-${String(MONTH_INDEX[mon] + 1).padStart(2, "0")}-${day.padStart(2, "0")}`;
}

function isoFromDueInDays(dueInDays: number): string {
  const date = new Date(TODAY);
  date.setDate(date.getDate() + dueInDays);
  return toIso(date);
}

export const TODAY_ISO = toIso(TODAY);

export type CalendarEventType = "notice" | "deadline";

export type CalendarEvent = {
  date: string;
  type: CalendarEventType;
  title: string;
  client: string;
  ref: string;
  dueInDays?: number;
};

export const EVENT_TYPE_META: Record<CalendarEventType, { label: string; dotClass: string }> = {
  notice: { label: "Notice issued", dotClass: "bg-accent" },
  deadline: { label: "Reply / due date", dotClass: "bg-red" },
};

// one event per curated notice for when it was issued, another for when its
// reply falls due — built off the same records the rest of the dashboard
// reads, so the calendar never drifts from what Notice Register/Command Hub show
export const calendarEvents: CalendarEvent[] = clients.flatMap((client) =>
  noticesByClient[client.key].flatMap((notice) => [
    {
      date: isoFromFiled(notice.filed),
      type: "notice" as const,
      title: `${notice.type} issued — ${notice.section}`,
      client: client.shortName,
      ref: notice.id,
    },
    {
      date: isoFromDueInDays(notice.dueInDays),
      type: "deadline" as const,
      title: `${notice.label} reply due`,
      client: client.shortName,
      ref: notice.id,
      dueInDays: notice.dueInDays,
    },
  ])
);

export type Urgency = "overdue" | "soon" | "normal";

export function urgencyOf(event: CalendarEvent): Urgency {
  if (event.type !== "deadline" || event.dueInDays === undefined) return "normal";
  if (event.dueInDays < 0) return "overdue";
  if (event.dueInDays <= 7) return "soon";
  return "normal";
}
