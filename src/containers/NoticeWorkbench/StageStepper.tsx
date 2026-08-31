"use client";

import { WSTAGES } from "@/constants/workbench";

type StageStepperProps = {
  stage: number;
  /** the furthest stage this matter has actually reached — 3 while still at
   * extraction/validation (no draft yet), 6 once a draft exists */
  reached: number;
  onSelect: (stage: number) => void;
};

// the clickable 7-node progress strip along the top of the workbench —
// nodes before `reached` read done, the one at `reached` reads "next up",
// everything after reads upcoming. Independent of which stage is currently
// being viewed, which gets its own highlight.
export default function StageStepper({ stage, reached, onSelect }: StageStepperProps) {
  return (
    <div className="flex overflow-x-auto border-b border-border bg-surface2">
      {WSTAGES.map((s) => {
        const done = s.n < reached;
        const next = s.n === reached;
        const current = s.n === stage;
        return (
          <button
            key={s.n}
            type="button"
            onClick={() => onSelect(s.n)}
            className={`relative flex min-w-[124px] flex-1 flex-col gap-1 border-r border-border2 px-3 py-2.5 text-left transition-colors last:border-r-0 ${
              current ? "bg-surface after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-accent" : "bg-surface2 hover:bg-surface"
            }`}
          >
            <div className="flex items-center gap-1.5 text-[11.5px] font-bold text-text">
              <span
                className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
                  current
                    ? "border-[1.5px] border-accent bg-accent-dim text-accent"
                    : done
                      ? "bg-green text-white"
                      : next
                        ? "border-[1.5px] border-gold bg-gold/10 text-gold"
                        : "border-[1.5px] border-border bg-surface text-text3"
                }`}
              >
                {done ? "✓" : s.n}
              </span>
              {s.title}
              {s.deterministic && (
                <span className="rounded border border-border2 bg-surface2 px-1 py-px text-[8.5px] font-semibold uppercase tracking-wide text-text3">
                  code
                </span>
              )}
            </div>
            <div className="text-[10px] text-text3">{s.subtitle}</div>
          </button>
        );
      })}
    </div>
  );
}
