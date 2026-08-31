"use client";

import { useState } from "react";
import { CheckCircle2, ClipboardCheck } from "lucide-react";
import KpiGrid from "@/components/KpiGrid/KpiGrid";
import { rupees } from "@/constants/notices";
import { PORTFOLIO_KEY, useActiveClient } from "@/wrappers/ActiveClientProvider";
import ReviewModal from "./ReviewModal";
import {
  confidenceTone,
  flagTone,
  reviewItems as allReviewItems,
  type ReviewItem,
} from "./reviewItems";

export default function ReviewQueue() {
  const [selected, setSelected] = useState<ReviewItem | null>(null);
  const { client, clientKey } = useActiveClient();

  // no client picked yet (still on Client Portfolio's reduced sidebar) shows
  // every client's queue, each card already labelled with its own client —
  // picking one narrows it down, same as every other client-scoped screen
  const reviewItems =
    clientKey === PORTFOLIO_KEY
      ? allReviewItems
      : allReviewItems.filter((item) => item.client === client.shortName);
  const urgentCount = reviewItems.filter((item) => item.urgent).length;

  const kpis = [
    {
      label: "Awaiting Review",
      value: String(reviewItems.length),
      tone: "text-text",
      meta: "Fields flagged below threshold",
    },
    {
      label: "Urgent",
      value: String(urgentCount),
      tone: "text-red",
      meta: "Due within 14 days",
    },
    {
      label: "Straight Through",
      value: "31",
      tone: "text-green",
      meta: "No correction needed this month",
    },
    {
      label: "Accuracy",
      value: "94%",
      tone: "text-text",
      meta: "Fields correct on first pass",
    },
  ];

  return (
    <div className="flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] font-bold text-text">
          <ClipboardCheck className="h-4 w-4 text-text2" strokeWidth={2} />
          Review Queue — Extractions Needing Your Decision
        </div>
        <button
          type="button"
          className="h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
        >
          Accept all high-confidence
        </button>
      </div>

      {reviewItems.length === 0 ? (
        <div className="rounded-app-lg border border-border bg-surface p-8 text-center shadow-app">
          <CheckCircle2 className="mx-auto mb-3 h-[34px] w-[34px] opacity-30" strokeWidth={1.5} />
          <h4 className="mb-1 text-[14px] font-bold text-text2">
            Nothing needs review
          </h4>
          <p className="mx-auto mb-4 max-w-[340px] text-[12px] text-text3">
            Every notice cleared the confidence threshold and is waiting as a
            draft.
          </p>
        </div>
      ) : (
        <>
          <KpiGrid items={kpis} />

          <div className="rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
            Notices appear here when a field falls below the confidence
            threshold set in Settings. Everything else goes straight to
            draft.
          </div>

          <div className="flex flex-col gap-2.5">
            {reviewItems.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelected(item)}
                className={`cursor-pointer rounded-app-lg border border-border bg-surface p-3.5 shadow-app transition-[transform,border-color] duration-150 hover:-translate-y-0.5 hover:border-accent sm:p-4 ${
                  item.urgent ? "border-l-[3px] border-l-red" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-[13px] font-bold text-text">
                      {item.type} · {item.section}
                    </div>
                    <div className="mt-0.5 text-[11px] text-text3">
                      {item.client} ·{" "}
                      <span className="font-mono">{item.gstin}</span>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-mono text-[13px] font-bold text-text">
                      {rupees(item.demand)}
                    </div>
                    <div
                      className={`text-[10.5px] ${
                        item.urgent
                          ? "font-bold text-red"
                          : "font-normal text-text3"
                      }`}
                    >
                      Due {item.due}
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 text-[11.5px] leading-relaxed text-text2">
                  {item.why}
                </div>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {item.flags.map((flag) => (
                    <span
                      key={flag.label}
                      className={`rounded-[4px] border px-1.5 py-1 font-mono text-[10px] font-semibold ${flagTone(
                        item.confidence
                      )}`}
                    >
                      {flag.label}
                    </span>
                  ))}
                </div>

                <div className="mt-2.5 flex items-center justify-between border-t border-border2 pt-2.5">
                  <span className="text-[11px] text-text3">
                    Confidence{" "}
                    <b
                      className={`font-mono ${confidenceTone(
                        item.confidence
                      )}`}
                    >
                      {Math.round(item.confidence * 100)}%
                    </b>
                  </span>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setSelected(item);
                    }}
                    className="cursor-pointer rounded-app bg-accent px-2.5 py-1 text-[11px] font-semibold text-white hover:opacity-90"
                  >
                    Review →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <ReviewModal item={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
