"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Gavel } from "lucide-react";
import { SPINE_CASES, STAGES, stageOf, type StageKey } from "@/constants/litigationSpine";
import { PORTFOLIO_KEY, useActiveClient } from "@/wrappers/ActiveClientProvider";
import SpineCaseCard from "./SpineCaseCard";

type SpineFilter = "all" | "open" | "urgent" | "closed";

export default function LitigationSpine() {
  const { clientKey } = useActiveClient();
  const router = useRouter();

  const mine =
    clientKey === PORTFOLIO_KEY ? SPINE_CASES : SPINE_CASES.filter((c) => c.clientKey === clientKey);

  const [filter, setFilter] = useState<SpineFilter>("all");
  const [stageFilter, setStageFilter] = useState<StageKey | null>(null);

  const counts: Record<StageKey, number> = { notice: 0, reply: 0, hearing: 0, order: 0, appeal: 0, closed: 0 };
  const urgentByStage: Record<StageKey, number> = { notice: 0, reply: 0, hearing: 0, order: 0, appeal: 0, closed: 0 };
  mine.forEach((c) => {
    const key = stageOf(c);
    counts[key] += 1;
    if (!c.closed && c.daysLeft !== null && c.daysLeft <= 7) urgentByStage[key] += 1;
  });
  const maxCount = Math.max(1, ...Object.values(counts));

  let shown = mine.filter((c) => {
    if (filter === "open") return !c.closed;
    if (filter === "urgent") return c.daysLeft !== null && c.daysLeft <= 7 && !c.closed;
    if (filter === "closed") return c.closed;
    return true;
  });
  if (stageFilter) shown = shown.filter((c) => stageOf(c) === stageFilter);

  const stageName = stageFilter ? STAGES.find((s) => s.key === stageFilter)?.name : null;

  function toggleStage(key: StageKey) {
    setStageFilter((current) => (current === key ? null : key));
  }

  return (
    <div className="flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] font-bold text-text">
          <Gavel className="h-4 w-4 text-text2" strokeWidth={2} />
          Case Timeline — Statutory Progression
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["all", "open", "urgent", "closed"] as SpineFilter[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`h-7 cursor-pointer rounded-[5px] border px-2.5 text-[11px] font-semibold ${
                filter === key
                  ? "border-accent bg-accent-dim text-accent"
                  : "border-border bg-surface text-text3 hover:border-accent hover:text-accent"
              }`}
            >
              {key === "all" ? `All ${mine.length}` : key[0].toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {STAGES.map((s) => {
          const count = counts[s.key] ?? 0;
          const urgentCount = urgentByStage[s.key] ?? 0;
          const pct = Math.round((count / maxCount) * 100);
          return (
            <button
              key={s.key}
              type="button"
              onClick={() => toggleStage(s.key)}
              className={`flex flex-col gap-1 rounded-app-lg border p-3 text-left transition-colors ${
                stageFilter === s.key ? "border-accent bg-accent-dim" : "border-border bg-surface hover:border-accent"
              }`}
            >
              <div className="text-[11px] font-bold text-text">{s.name}</div>
              <div className={`font-mono text-[19px] font-extrabold ${count ? "text-text" : "text-text3/50"}`}>
                {count}
              </div>
              <div className={`text-[10.5px] ${urgentCount ? "font-bold text-red" : "text-text3"}`}>
                {urgentCount ? `${urgentCount} urgent` : s.detail}
              </div>
              <div className="h-1 overflow-hidden rounded-full bg-border2">
                <div
                  className={`h-full ${urgentCount ? "bg-red" : pct > 60 ? "bg-gold" : "bg-accent"}`}
                  style={{ width: count ? `${Math.max(8, pct)}%` : "0%" }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {stageName ? (
        <div className="flex items-center gap-2.5">
          <span className="text-[12px] text-text2">
            Showing <b className="text-text">{stageName}</b> — {shown.length} matter{shown.length === 1 ? "" : "s"}
          </span>
          <button
            type="button"
            onClick={() => setStageFilter(null)}
            className="cursor-pointer text-[11px] font-semibold text-accent hover:underline"
          >
            Clear
          </button>
        </div>
      ) : (
        <div className="rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
          Each matter follows the statutory progression for its own form family. Select a stage above to filter, or
          read the tracks below.
        </div>
      )}

      {shown.length ? (
        <div>
          {shown.map((matterCase) => (
            <SpineCaseCard
              key={matterCase.id}
              matterCase={matterCase}
              onOpenWorkbench={() => router.push("/notice-workbench")}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-app-lg border border-border bg-surface p-8 text-center shadow-app">
          <Gavel className="mx-auto mb-3 h-[34px] w-[34px] opacity-30" strokeWidth={1.5} />
          <h4 className="mb-1 text-[14px] font-bold text-text2">Nothing at this stage</h4>
          <p className="text-[12px] text-text3">Select another stage, or clear the filter.</p>
        </div>
      )}
    </div>
  );
}
