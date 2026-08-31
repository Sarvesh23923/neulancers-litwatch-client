"use client";

import { useState } from "react";
import { CreditCard } from "lucide-react";
import Meter from "@/components/Meter/Meter";
import Table, { type TableColumn } from "@/components/Table/Table";
import Badge from "@/components/ui/Badge";
import { billing, overageRate } from "@/constants/billing";
import { rupees } from "@/constants/notices";
import PlansModal from "./PlansModal";
import { invoices, projectedNotices, type Invoice } from "./billingData";

const invoiceColumns: TableColumn<Invoice>[] = [
  {
    header: "Invoice",
    render: (invoice) => (
      <span className="rounded border border-accent/20 bg-accent-dim px-2 py-0.5 font-mono text-[11px] font-bold text-accent">
        {invoice.no}
      </span>
    ),
    cellClassName: "whitespace-nowrap",
  },
  {
    header: "Date",
    render: (invoice) => invoice.date,
    cellClassName: "whitespace-nowrap text-[11px]",
  },
  {
    header: "Period",
    render: (invoice) => invoice.period,
    cellClassName: "whitespace-nowrap text-[11px] text-text3",
  },
  {
    header: "Base",
    render: (invoice) => rupees(invoice.base),
    cellClassName: "whitespace-nowrap font-mono text-text",
  },
  {
    header: "GST 18%",
    render: (invoice) => rupees(invoice.gst),
    cellClassName: "whitespace-nowrap font-mono text-text3",
  },
  {
    header: "Total",
    render: (invoice) => rupees(invoice.total),
    cellClassName: "whitespace-nowrap font-mono font-bold text-text",
  },
  {
    header: "Status",
    render: (invoice) => (
      <Badge tone="bg-green/10 text-green">{invoice.status}</Badge>
    ),
    cellClassName: "whitespace-nowrap",
  },
  {
    header: "",
    render: () => (
      <button
        type="button"
        className="h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
      >
        PDF
      </button>
    ),
    cellClassName: "whitespace-nowrap",
  },
];

type SubscriptionProps = {
  /** dropped into a Settings tab instead of rendered as its own page — skips
   * the page-level background and padding since Settings already provides those */
  embedded?: boolean;
};

export default function Subscription({ embedded = false }: SubscriptionProps) {
  const [changingPlan, setChangingPlan] = useState(false);

  return (
    <div className={embedded ? "flex flex-col gap-3" : "flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5"}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] font-bold text-text">
          <CreditCard className="h-4 w-4 text-text2" strokeWidth={2} />
          Subscription &amp; Billing
        </div>
        <button
          type="button"
          onClick={() => setChangingPlan(true)}
          className="h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
        >
          Change plan
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[16px] font-bold text-text">
                {billing.plan}
              </div>
              <div className="mt-1 text-[11px] text-text3">
                Monthly · renews {billing.renews}
              </div>
            </div>
            <Badge tone="bg-green/10 text-green">Active</Badge>
          </div>

          <div className="mb-1 mt-4 flex flex-wrap items-baseline gap-2">
            <span className="font-mono text-[30px] font-bold tracking-tight text-text">
              {rupees(billing.price)}
            </span>
            <span className="text-[11px] text-text3">
              + 18% GST · per month
            </span>
          </div>
          <div className="mb-4 text-[11.5px] text-text2">
            Next invoice{" "}
            <strong className="text-text">{rupees(billing.total)}</strong>{" "}
            including GST of {rupees(billing.gst)}.
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-app border border-border bg-surface2 px-3.5 py-3">
            <span className="rounded-[5px] border border-border bg-surface px-2.5 py-1 font-mono text-[10.5px] font-bold text-text2">
              UPI
            </span>
            <div className="min-w-[140px] flex-1">
              <div className="text-[12px] font-semibold text-text">
                Autopay via UPI
              </div>
              <div className="font-mono text-[11px] text-text3">
                {billing.upi}
              </div>
            </div>
            <button
              type="button"
              className="h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
            >
              Change
            </button>
          </div>

          <div className="mt-3.5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setChangingPlan(true)}
              className="h-7 cursor-pointer rounded-[5px] border border-border bg-surface px-2.5 text-[11px] text-text3 hover:border-accent hover:text-accent"
            >
              Change plan
            </button>
            <button
              type="button"
              className="h-7 cursor-pointer rounded-[5px] border border-red/30 bg-surface px-2.5 text-[11px] text-red hover:border-red"
            >
              Cancel subscription
            </button>
          </div>
        </div>

        <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
          <div className="flex items-center gap-2 text-[13px] font-bold text-text">
            <span className="h-2 w-2 rounded-full bg-accent" />
            This Cycle · {billing.cycle}
          </div>

          <div className="mt-3 flex flex-col gap-3">
            <Meter
              label="Notices processed"
              used={billing.used.notices}
              cap={billing.cap.notices}
            />
            <Meter
              label="AI drafts generated"
              used={billing.used.drafts}
              cap={billing.cap.drafts}
            />
            <Meter
              label="Registrations connected"
              used={billing.used.gstins}
              cap={billing.cap.gstins}
            />
            <Meter
              label="Portal API calls"
              used={billing.used.apiCalls}
              cap={billing.cap.apiCalls}
            />
            <Meter
              label="Document storage"
              used={billing.used.storage}
              cap={billing.cap.storage}
              unit=" GB"
            />
          </div>

          <div className="mt-3.5 rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
            At this pace the cycle finishes near{" "}
            <strong className="text-text">{projectedNotices} notices</strong> —
            comfortably inside the plan. Notices beyond {billing.cap.notices}{" "}
            are billed at {rupees(overageRate)} each.
          </div>
        </div>
      </div>

      <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
        <div className="flex flex-wrap items-center gap-2 text-[13px] font-bold text-text">
          <span className="h-2 w-2 rounded-full bg-teal" />
          Invoices
          <span className="text-[10.5px] font-normal text-text3">
            GST invoices raised on your practice GSTIN
          </span>
        </div>
        <div className="mt-3">
          <Table
            columns={invoiceColumns}
            rows={invoices}
            rowKey={(invoice) => invoice.no}
          />
        </div>
      </div>

      <PlansModal
        open={changingPlan}
        onClose={() => setChangingPlan(false)}
      />
    </div>
  );
}
