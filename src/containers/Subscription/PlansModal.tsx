"use client";

import Modal from "@/components/Modal/Modal";
import Badge from "@/components/ui/Badge";
import { billing } from "@/constants/billing";
import { rupees } from "@/constants/notices";
import { plans } from "./billingData";

type PlansModalProps = {
  open: boolean;
  onClose: () => void;
};

// Which row is current, and whether a move is an upgrade or a downgrade, comes
// off billing.plan / billing.price rather than a flag on the plan list — so
// switching the practice's plan doesn't need two edits to stay consistent.
export default function PlansModal({ open, onClose }: PlansModalProps) {
  if (!open) return null;

  return (
    <Modal>
      <div className="flex shrink-0 items-center justify-between gap-3 rounded-t-[14px] border-b border-border bg-surface2 px-[22px] py-[18px]">
        <h2 className="text-[16px] font-bold text-text">Change Plan</h2>
        <button
          type="button"
          onClick={onClose}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-app border border-border bg-surface text-[16px] text-text2 hover:border-red hover:text-red"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-[18px]">
        <div className="flex flex-col gap-2.5">
          {plans.map((plan) => {
            const current = plan.name === billing.plan;

            return (
              <div
                key={plan.name}
                className={`flex flex-wrap items-center gap-3.5 rounded-app border p-3.5 ${
                  current
                    ? "border-accent bg-accent-dim"
                    : "border-border bg-surface"
                }`}
              >
                <div className="min-w-[180px] flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-bold text-text">
                      {plan.name}
                    </span>
                    {current && (
                      <Badge tone="bg-azure/10 text-azure">Current</Badge>
                    )}
                  </div>
                  <div className="mt-1 text-[11px] text-text3">
                    {plan.notices} notices · {plan.gstins} registrations ·{" "}
                    {plan.storage} · {plan.users}
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-mono text-[16px] font-bold text-text">
                    {rupees(plan.price)}
                  </div>
                  <div className="text-[10px] text-text3">per month</div>
                </div>

                {!current &&
                  (plan.price > billing.price ? (
                    <button
                      type="button"
                      onClick={onClose}
                      className="h-7 cursor-pointer rounded-app bg-accent px-2.5 text-[11px] font-semibold text-white hover:opacity-90"
                    >
                      Upgrade
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onClose}
                      className="cursor-pointer rounded-[5px] border border-border bg-surface px-3 py-2 text-[11px] text-text3 hover:border-accent hover:text-accent"
                    >
                      Downgrade
                    </button>
                  ))}
              </div>
            );
          })}
        </div>

        <div className="mt-2.5 rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
          The Firm plan adds users, so associates can prepare replies for
          partner approval. Everything else in the product is identical.
        </div>
      </div>
    </Modal>
  );
}
