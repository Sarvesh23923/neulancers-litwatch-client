"use client";

import {
  categoryColumns,
  headColumns,
  taxHeadColumns,
  categoryTotal,
  outstandingTone,
  paymentSummary,
  rupeesCompact,
  type CategoryBreakup,
  type PaymentRecord,
} from "./paymentData";

type PaymentDrawerProps = {
  record: PaymentRecord | null;
  onClose: () => void;
};

export default function PaymentDrawer({ record, onClose }: PaymentDrawerProps) {
  if (!record) return null;
  const summary = paymentSummary(record);

  return (
    <>
      <div
        className="fixed inset-0 z-90 bg-black/25 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside className="fixed inset-y-0 right-0 z-95 flex w-full max-w-[520px] flex-col border-l border-border bg-surface shadow-app-md">
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-5 py-4">
          <h2 className="text-[15px] font-bold text-text">
            Payment Detail — {record.noticeId}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-app border border-border text-[16px] text-text2 hover:border-red hover:text-red"
          >
            x
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-[18px]">
          <section className="mb-[18px]">
            <h3 className="mb-2.5 border-b border-border2 pb-[5px] text-[10.5px] font-bold uppercase tracking-[1px] text-text3">
              Notice Information
            </h3>
            <DetailRow label="GSTIN" mono>
              {record.gstin}
            </DetailRow>
            <DetailRow label="Notice Type">{record.type}</DetailRow>
            <DetailRow label="Financial Year" mono>
              {record.fy}
            </DetailRow>
            <DetailRow label="Payment Reference" mono>
              {record.reference}
            </DetailRow>
          </section>

          <section className="mb-[18px]">
            <h3 className="mb-2.5 border-b border-border2 pb-[5px] text-[10.5px] font-bold uppercase tracking-[1px] text-text3">
              Payment Summary
            </h3>
            <DetailRow label="Total Demand">{rupeesCompact(summary.demand)}</DetailRow>
            <DetailRow label="Total Paid">
              <span className="text-green">{rupeesCompact(summary.paid)}</span>
            </DetailRow>
            <DetailRow label="Balance Outstanding">
              <span className={summary.balance > 0 ? "text-red" : "text-green"}>
                {rupeesCompact(summary.balance)}
              </span>
            </DetailRow>
            <div className="mt-3">
              <div className="mb-1 flex items-baseline justify-between">
                <span className="text-[11px] text-text2">Outstanding Percentage</span>
                <span className="font-mono text-[11px] font-semibold text-text">
                  {summary.outstandingPct}%
                </span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full border border-border2 bg-surface2">
                <div
                  className={`h-full rounded-full ${outstandingTone(summary.outstandingPct)}`}
                  style={{ width: `${summary.outstandingPct}%` }}
                />
              </div>
            </div>
          </section>

          <section>
            <h3 className="mb-2.5 border-b border-border2 pb-[5px] text-[10.5px] font-bold uppercase tracking-[1px] text-text3">
              Category Breakdown
            </h3>
            <div className="flex flex-col gap-2.5">
              {categoryColumns.map((category) => (
                <CategoryCard
                  key={category.key}
                  label={category.label}
                  breakup={record[category.key]}
                />
              ))}
            </div>
          </section>
        </div>
      </aside>
    </>
  );
}

function CategoryCard({
  label,
  breakup,
}: {
  label: string;
  breakup: CategoryBreakup;
}) {
  return (
    <div className="rounded-app border border-border2 bg-surface2/50 px-3 py-2.5">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[11.5px] font-semibold text-text">{label}</span>
        <span className="font-mono text-[12px] font-bold text-text">
          {rupeesCompact(categoryTotal(breakup))}
        </span>
      </div>
      <table className="w-full text-[10.5px]">
        <thead>
          <tr>
            <th className="w-1/4" />
            {taxHeadColumns.map((taxHead) => (
              <th
                key={taxHead.key}
                className="pb-1 text-right font-semibold text-text3"
              >
                {taxHead.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {headColumns.map((head) => (
            <tr key={head.key} className="border-t border-border2">
              <td className="py-1 text-text2">{head.label}</td>
              {taxHeadColumns.map((taxHead) => (
                <td
                  key={taxHead.key}
                  className="py-1 text-right font-mono text-text2"
                >
                  {rupeesCompact(breakup[head.key][taxHead.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DetailRow({
  label,
  mono,
  children,
}: {
  label: string;
  mono?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex justify-between gap-4 border-b border-border2 py-[7px] text-[12px] last:border-b-0">
      <span className="text-text2">{label}</span>
      <span
        className={`text-right font-semibold text-text ${mono ? "font-mono" : ""}`}
      >
        {children}
      </span>
    </div>
  );
}
