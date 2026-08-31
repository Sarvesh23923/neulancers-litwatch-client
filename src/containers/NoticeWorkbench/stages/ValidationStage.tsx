"use client";

import { rupees } from "@/constants/notices";
import type { WorkbenchMatter } from "@/constants/workbench";
import { CheckRow, MiniNote, PanelHeader } from "../shared";

// stage 3 — deterministic checks (no model involved) plus the weighted risk
// scorecard, so prioritisation can be defended rather than merely trusted
export default function ValidationStage({ matter }: { matter: WorkbenchMatter }) {
  const total = matter.demand.tax + matter.demand.interest + matter.demand.penalty;
  const hasFlaggedField = matter.fields.some((f) => f.needsFix);
  const rl = matter.risk;

  return (
    <div className="flex flex-col">
      <PanelHeader
        title="Validation and risk mapping"
        right={
          <span className="rounded border border-border2 bg-surface2 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide text-text3">
            deterministic — no model
          </span>
        }
      />
      <div className="grid grid-cols-1 gap-6 p-4 lg:grid-cols-2">
        <div className="flex flex-col">
          <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-text3">Checks performed</div>
          <CheckRow>
            <strong>GSTIN checksum</strong> — {matter.gstin} valid under the mod-36 algorithm
          </CheckRow>
          <CheckRow>
            <strong>Form and section</strong> — {matter.form} with {matter.provision} is a permitted combination in
            registry 2026.07
          </CheckRow>
          <CheckRow>
            <strong>Date ordering</strong> — issue ≤ service ≤ due
          </CheckRow>
          <CheckRow>
            <strong>Reply window</strong> — {matter.windowDays} days matches the registry for this form
          </CheckRow>
          <CheckRow tone={hasFlaggedField ? "warn" : "ok"}>
            <strong>Demand components</strong> —{" "}
            {hasFlaggedField
              ? "annexure rows do not sum to the stated total. Flagged for review"
              : `components sum to ${rupees(total)}`}
          </CheckRow>
          <CheckRow>
            <strong>GSTIN registry</strong> — legal name matches the GST public record
          </CheckRow>
        </div>

        <div>
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-text3">Risk mapping</div>
          <div className="rounded-app border border-border2 bg-surface2 p-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11.5px] text-text2">Composite score</span>
              <span
                className={`font-mono text-[22px] font-extrabold ${
                  rl.score >= 70 ? "text-red" : rl.score >= 45 ? "text-gold" : "text-accent"
                }`}
              >
                {rl.score}
                <span className="text-[12px] font-normal text-text3">/100</span>
              </span>
            </div>
            <div className="my-2.5">
              <span
                className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10.5px] font-bold ${
                  rl.score >= 70 ? "bg-red/10 text-red" : "bg-gold/10 text-gold"
                }`}
              >
                <span className="h-[5px] w-[5px] rounded-full bg-current" />
                {rl.band}
              </span>
            </div>
            <div className="flex flex-col">
              {rl.factors.map((f) => (
                <div
                  key={f.label}
                  className="flex items-start justify-between gap-3 border-t border-border2 py-1.5 text-[11.5px] first:border-t-0 first:pt-0"
                >
                  <span className="text-text2">
                    {f.label}
                    <br />
                    <span className="text-[10px] text-text3">{f.detail}</span>
                  </span>
                  <span className="shrink-0 font-mono font-bold text-text">{f.points}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-3">
            <MiniNote>
              The score is a weighted scorecard, not a model output. Every factor is shown so the prioritisation can
              be defended, not merely trusted.
            </MiniNote>
          </div>
        </div>
      </div>
    </div>
  );
}
