"use client";

import { useState } from "react";
import { FileBarChart2 } from "lucide-react";
import Badge from "@/components/ui/Badge";
import ReportModal from "./ReportModal";
import { reports } from "./reports";

type ReportsExportProps = {
  /** dropped into a Settings tab instead of rendered as its own page — skips
   * the page-level background and padding since Settings already provides those */
  embedded?: boolean;
};

export default function ReportsExport({ embedded = false }: ReportsExportProps) {
  const [generating, setGenerating] = useState<string | null>(null);

  return (
    <div className={embedded ? "flex flex-col gap-3" : "flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5"}>
      <div className="flex items-center gap-2 text-[13px] font-bold text-text">
        <FileBarChart2 className="h-4 w-4 text-text2" strokeWidth={2} />
        Reports &amp; Export
      </div>

      <div className="rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
        Reports draw from live data at the moment you generate them. Nothing is
        cached, so a report is always current.
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {reports.map((report) => (
          <div
            key={report.name}
            className="flex gap-3.5 rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] bg-accent-dim text-accent">
              <report.icon className="h-4 w-4" strokeWidth={2} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[13.5px] font-bold text-text">
                {report.name}
              </div>
              <p className="mt-1 text-[11.5px] leading-relaxed text-text2">
                {report.description}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <Badge tone="bg-surface2 text-text3">{report.formats}</Badge>
                <button
                  type="button"
                  onClick={() => setGenerating(report.name)}
                  className="h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
                >
                  Generate
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* keyed on the report so each one opens with the default sections
          ticked, rather than inheriting what was toggled last time */}
      <ReportModal
        key={generating ?? "closed"}
        report={generating}
        onClose={() => setGenerating(null)}
      />
    </div>
  );
}
