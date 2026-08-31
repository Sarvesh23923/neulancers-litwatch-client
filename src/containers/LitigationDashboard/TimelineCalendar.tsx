"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from "lucide-react";
import { TODAY } from "@/constants/notices";
import {
  calendarEvents,
  EVENT_TYPE_META,
  TODAY_ISO,
  urgencyOf,
  type CalendarEvent,
  type Urgency,
} from "./calendarEvents";

const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function isoDate(y: number, m: number, d: number) {
  return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function formatSelectedDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// grouped once from the static event list, not on every render
const eventsByDate = calendarEvents.reduce<Record<string, CalendarEvent[]>>((acc, ev) => {
  (acc[ev.date] ??= []).push(ev);
  return acc;
}, {});

function EventRow({ event }: { event: CalendarEvent }) {
  const [, month, day] = event.date.split("-").map(Number);
  const urgency = urgencyOf(event);

  return (
    <div
      className={`flex items-start gap-2.5 rounded-app px-1.5 py-2 ${
        urgency === "overdue" ? "bg-red/10" : urgency === "soon" ? "bg-gold/10" : ""
      }`}
    >
      <div className="w-[38px] shrink-0 text-center">
        <div className="text-[14px] font-extrabold leading-none text-text">
          {String(day).padStart(2, "0")}
        </div>
        <div className="mt-0.5 text-[8.5px] uppercase tracking-wide text-text3">
          {MONTH_NAMES[month - 1].slice(0, 3)}
        </div>
      </div>
      <span
        className={`mt-[5px] h-[7px] w-[7px] shrink-0 rounded-full ${EVENT_TYPE_META[event.type].dotClass}`}
      />
      <div className="min-w-0 flex-1">
        <div className="text-[11.5px] font-semibold text-text">{event.title}</div>
        <div className="mt-0.5 truncate text-[10px] text-text3">
          {event.client} · {event.ref}
        </div>
      </div>
      {urgency === "overdue" && (
        <span className="shrink-0 self-center rounded bg-red px-1.5 py-0.5 text-[8.5px] font-extrabold uppercase text-white">
          Overdue
        </span>
      )}
      {urgency === "soon" && (
        <span className="shrink-0 self-center rounded bg-gold px-1.5 py-0.5 text-[8.5px] font-extrabold uppercase text-white">
          Due soon
        </span>
      )}
    </div>
  );
}

export default function TimelineCalendar() {
  const [viewYear, setViewYear] = useState(TODAY.getFullYear());
  const [viewMonth, setViewMonth] = useState(TODAY.getMonth());
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const cells = useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const startOffset = firstOfMonth.getDay();
    const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();
    const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

    return Array.from({ length: totalCells }, (_, i) => {
      const dayNum = i - startOffset + 1;
      let cellDate: number;
      let cellMonth = viewMonth;
      let cellYear = viewYear;
      let isOut = false;

      if (dayNum < 1) {
        cellDate = daysInPrevMonth + dayNum;
        cellMonth = viewMonth - 1;
        isOut = true;
      } else if (dayNum > daysInMonth) {
        cellDate = dayNum - daysInMonth;
        cellMonth = viewMonth + 1;
        isOut = true;
      } else {
        cellDate = dayNum;
      }
      if (cellMonth < 0) {
        cellMonth = 11;
        cellYear -= 1;
      }
      if (cellMonth > 11) {
        cellMonth = 0;
        cellYear += 1;
      }

      const iso = isoDate(cellYear, cellMonth, cellDate);
      const dayEvents = eventsByDate[iso] ?? [];
      const worst = dayEvents.reduce<Urgency>((acc, ev) => {
        const u = urgencyOf(ev);
        if (u === "overdue") return "overdue";
        if (u === "soon" && acc !== "overdue") return "soon";
        return acc;
      }, "normal");

      return { iso, day: cellDate, isOut, isToday: iso === TODAY_ISO, events: dayEvents, worst };
    });
  }, [viewYear, viewMonth]);

  const monthEvents = useMemo(
    () =>
      calendarEvents
        .filter((ev) => {
          const [y, m] = ev.date.split("-").map(Number);
          return y === viewYear && m - 1 === viewMonth;
        })
        .sort((a, b) => a.date.localeCompare(b.date)),
    [viewYear, viewMonth]
  );

  const selectedEvents = selectedDay ? (eventsByDate[selectedDay] ?? []) : [];

  function goPrev() {
    setSelectedDay(null);
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  }
  function goNext() {
    setSelectedDay(null);
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  }
  function goToday() {
    setViewYear(TODAY.getFullYear());
    setViewMonth(TODAY.getMonth());
    setSelectedDay(TODAY_ISO);
  }

  return (
    <div className="rounded-app-lg border border-border bg-surface p-4 shadow-app">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-[14.5px] font-bold text-text">
          <CalendarIcon className="h-4 w-4 text-accent" strokeWidth={1.7} />
          Timeline Calendar
        </h3>
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-[10.5px] font-medium text-text3">
            notices · due dates — click a day to open it
          </span>
          <Link
            href="/deadline-tracker"
            className="flex items-center gap-1 rounded-app border border-accent px-2.5 py-1 text-[11px] font-bold text-accent hover:bg-accent-dim"
          >
            All Deadlines
            <ChevronRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      <div className="my-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous month"
            className="flex h-[27px] w-[27px] items-center justify-center rounded-app border border-border text-text2 hover:border-accent hover:text-accent"
          >
            <ChevronLeft className="h-[13px] w-[13px]" />
          </button>
          <div className="min-w-[122px] text-center text-[13.5px] font-extrabold text-text">
            {MONTH_NAMES[viewMonth]} {viewYear}
          </div>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next month"
            className="flex h-[27px] w-[27px] items-center justify-center rounded-app border border-border text-text2 hover:border-accent hover:text-accent"
          >
            <ChevronRight className="h-[13px] w-[13px]" />
          </button>
          <button
            type="button"
            onClick={goToday}
            className="ml-1 h-[27px] rounded-app border border-border px-2.5 text-[11px] font-semibold text-text2 hover:border-accent hover:text-accent"
          >
            Today
          </button>
        </div>
        <div className="flex flex-wrap gap-3 text-[10.5px] text-text3">
          {Object.values(EVENT_TYPE_META).map((meta) => (
            <span key={meta.label} className="flex items-center gap-1.5">
              <span className={`h-[7px] w-[7px] rounded-full ${meta.dotClass}`} />
              {meta.label}
            </span>
          ))}
          <span className="flex items-center gap-1.5">
            <span className="h-[7px] w-[7px] rounded-full bg-red shadow-[0_0_0_2px_rgba(192,57,43,0.15)]" />
            Overdue
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-[7px] w-[7px] rounded-full bg-gold shadow-[0_0_0_2px_rgba(196,122,10,0.15)]" />
            Due soon
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-[1.7fr_1fr] lg:items-start">
        <div className="grid grid-cols-7 gap-px overflow-hidden rounded-[10px] border border-border2 bg-border2">
          {DOW.map((d) => (
            <div
              key={d}
              className="bg-surface2 py-1.5 text-center text-[9.5px] font-bold tracking-wide text-text3"
            >
              {d}
            </div>
          ))}
          {cells.map((cell) => (
            <button
              key={cell.iso}
              type="button"
              disabled={cell.events.length === 0}
              onClick={() => setSelectedDay(cell.iso)}
              className={[
                "min-h-[62px] p-1 text-left transition-colors",
                cell.isOut ? "bg-surface2" : "bg-surface",
                cell.events.length > 0 ? "cursor-pointer hover:bg-accent-dim" : "cursor-default",
                cell.isToday ? "rounded-sm ring-1 ring-inset ring-accent" : "",
                cell.worst === "overdue"
                  ? "shadow-[inset_0_-3px_0_var(--red)]"
                  : cell.worst === "soon"
                    ? "shadow-[inset_0_-3px_0_var(--gold)]"
                    : "",
              ].join(" ")}
            >
              <div
                className={
                  cell.isToday
                    ? "flex h-[18px] w-[18px] items-center justify-center rounded-full bg-accent text-[10.5px] font-bold text-white"
                    : `text-[10.5px] font-bold ${cell.isOut ? "font-medium text-text3" : "text-text2"}`
                }
              >
                {cell.day}
              </div>
              {cell.events.length > 0 && (
                <div className="mt-1 flex flex-wrap gap-1">
                  {cell.events.slice(0, 3).map((ev) => {
                    const urgency = urgencyOf(ev);
                    return (
                      <span
                        key={`${ev.ref}-${ev.type}`}
                        title={`${ev.title} — ${ev.client}`}
                        className={`h-[7px] w-[7px] rounded-full ${EVENT_TYPE_META[ev.type].dotClass} ${
                          urgency !== "normal" ? "animate-pulse" : ""
                        }`}
                      />
                    );
                  })}
                </div>
              )}
              {cell.events.length > 3 && (
                <div className="mt-0.5 text-[8.5px] font-semibold text-text3">
                  +{cell.events.length - 3} more
                </div>
              )}
            </button>
          ))}
        </div>

        <aside className="flex min-w-0 flex-col gap-1">
          {selectedDay && (
            <div className="mb-2.5 rounded-app border border-accent bg-accent-dim p-3">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <div className="text-[11.5px] font-extrabold text-accent">
                  {formatSelectedDate(selectedDay)}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedDay(null)}
                  aria-label="Close"
                  className="flex h-5 w-5 items-center justify-center rounded-full text-text2 hover:bg-black/5"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
              {selectedEvents.length === 0 ? (
                <div className="py-2 text-center text-[11.5px] text-text3">Nothing on this day.</div>
              ) : (
                selectedEvents.map((ev) => <EventRow key={`${ev.ref}-${ev.type}`} event={ev} />)
              )}
            </div>
          )}
          <div className="mb-1 text-[10.5px] font-bold uppercase tracking-wide text-text3">
            This month, in order
          </div>
          <div className="flex max-h-[360px] flex-col overflow-y-auto">
            {monthEvents.length === 0 ? (
              <div className="py-4 text-center text-[11.5px] text-text3">
                Nothing on the calendar this month.
              </div>
            ) : (
              monthEvents.map((ev) => (
                <button
                  key={`${ev.ref}-${ev.type}`}
                  type="button"
                  onClick={() => setSelectedDay(ev.date)}
                  className="rounded-app text-left hover:bg-surface2"
                >
                  <EventRow event={ev} />
                </button>
              ))
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
