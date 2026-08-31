"use client";

import { rupees } from "@/constants/notices";
import { FLOWS, type SpineCase } from "@/constants/litigationSpine";

type SpineCaseCardProps = {
  matterCase: SpineCase;
  onOpenWorkbench: () => void;
};

// one matter's statutory progression — a track of form-by-form nodes, the
// fork showing what happens next once it's far enough along, and a "where
// this stands" strip with the deadline and a way into the workbench
export default function SpineCaseCard({ matterCase, onOpenWorkbench }: SpineCaseCardProps) {
  const flow = FLOWS[matterCase.flow];
  const urgent = matterCase.daysLeft !== null && matterCase.daysLeft <= 7 && !matterCase.closed;

  return (
    <div
      className={`mb-3.5 rounded-app-lg border bg-surface p-4 shadow-app ${
        urgent ? "border-l-[3px] border-l-red" : "border-border"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="rounded border border-border bg-surface2 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-text2">
              {matterCase.id}
            </span>
            {matterCase.closed ? (
              <Pill tone="green">Closed</Pill>
            ) : urgent ? (
              <Pill tone="red">Urgent</Pill>
            ) : (
              <Pill tone="azure">Active</Pill>
            )}
          </div>
          <div className="text-[13.5px] font-bold text-text">{flow.name}</div>
          <div className="mt-0.5 text-[11px] text-text3">
            {matterCase.clientName} · {matterCase.state} · {matterCase.section}
            {matterCase.demand ? ` · ${rupees(matterCase.demand)} at stake` : ""}
          </div>
        </div>
        {!matterCase.closed && (
          <div className="text-right">
            <div className="text-[10.5px] text-text3">Next deadline</div>
            <div className={`text-[13px] font-bold ${urgent ? "text-red" : "text-accent"}`}>{matterCase.deadline}</div>
            {matterCase.daysLeft !== null && (
              <div className={`text-[10.5px] ${urgent ? "font-bold text-red" : "text-text3"}`}>
                {matterCase.daysLeft} day{matterCase.daysLeft === 1 ? "" : "s"} remaining
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-start overflow-x-auto pb-1">
        {flow.steps.map((step, i) => {
          const cls = i < matterCase.at ? "done" : i === matterCase.at ? (urgent ? "over" : "now") : "pend";
          const done = matterCase.closed && i <= matterCase.at ? "done" : cls;
          const when = matterCase.dates[i] && matterCase.dates[i] !== "—" ? matterCase.dates[i] : null;
          return (
            <div key={step.form} className="flex items-start">
              <div className="flex w-[110px] shrink-0 flex-col items-center text-center">
                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[10.5px] font-extrabold ${
                    done === "done"
                      ? "bg-green text-white"
                      : done === "over"
                        ? "bg-red text-white"
                        : done === "now"
                          ? "bg-accent text-white"
                          : "border border-border2 bg-surface2 text-text3"
                  }`}
                >
                  {done === "done" ? "✓" : done === "over" ? "!" : i + 1}
                </div>
                <div className="mt-1.5 text-[11px] font-bold text-text">{step.form}</div>
                <div className="text-[10px] text-text3">{step.label}</div>
                <div className={`text-[9.5px] ${when ? "text-text3" : "text-text3/60"}`}>{when ?? step.window}</div>
              </div>
              {i < flow.steps.length - 1 && (
                <div className={`mt-3 h-px w-6 shrink-0 ${i < matterCase.at ? "bg-green" : "bg-border2"}`} />
              )}
            </div>
          );
        })}
      </div>

      {flow.fork && matterCase.at >= flow.fork.afterStep && (
        <div className="mt-3 rounded-app border border-border2 bg-surface2 p-3">
          <div className="mb-1.5 text-[10.5px] font-bold uppercase tracking-wide text-text3">{flow.fork.title}</div>
          {flow.fork.arms.map((arm) => (
            <div key={arm.form} className="flex items-start gap-1.5 py-1 text-[11.5px]">
              <span className="text-text3">└</span>
              <div className={matterCase.closed && arm.favourable ? "text-green" : "text-text2"}>
                <b>{arm.form}</b> — {arm.detail}
              </div>
            </div>
          ))}
        </div>
      )}

      <div
        className={`mt-3 flex flex-wrap items-center gap-3 rounded-app border p-3 ${
          urgent ? "border-red/25 bg-red/[0.05]" : "border-border2 bg-surface2"
        }`}
      >
        <div className="min-w-[220px] flex-1">
          <div className="text-[10.5px] font-bold uppercase tracking-wide text-text3">
            {matterCase.closed ? "Outcome" : "Where this stands"}
          </div>
          <div className="mt-1 text-[12px] leading-relaxed text-text2">{matterCase.action}</div>
          {!matterCase.closed && <div className="mt-1.5 text-[11.5px] font-semibold text-text">Next: {matterCase.next}</div>}
        </div>
        {!matterCase.closed && (
          <button
            type="button"
            onClick={onOpenWorkbench}
            className="h-7 cursor-pointer rounded-app bg-accent px-3 text-[11.5px] font-semibold text-white hover:opacity-90"
          >
            Open in workbench
          </button>
        )}
      </div>
    </div>
  );
}

function Pill({ tone, children }: { tone: "green" | "red" | "azure"; children: React.ReactNode }) {
  const toneClass = tone === "green" ? "bg-green/10 text-green" : tone === "red" ? "bg-red/10 text-red" : "bg-azure/10 text-azure";
  return (
    <span className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10.5px] font-bold ${toneClass}`}>
      <span className="h-[5px] w-[5px] rounded-full bg-current" />
      {children}
    </span>
  );
}
