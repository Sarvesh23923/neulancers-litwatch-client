"use client";

import { useRouter } from "next/navigation";
import Badge from "@/components/ui/Badge";
import ConsultantCard from "@/components/ui/ConsultantCard";
import Tag from "@/components/ui/Tag";
import {
  amountTone,
  deadlineTone,
  riskTone,
  rupees,
  statusTone,
  type Notice,
} from "@/constants/notices";

type NoticeDrawerProps = {
  notice: Notice | null;
  onClose: () => void;
};

export default function NoticeDrawer({ notice, onClose }: NoticeDrawerProps) {
  const router = useRouter();
  if (!notice) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-90 bg-black/25 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside className="fixed inset-y-0 right-0 z-95 flex w-full max-w-[520px] flex-col border-l border-border bg-surface shadow-app-md">
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-5 py-4">
          <h2 className="text-[15px] font-bold text-text">
            Notice Detail — {notice.id}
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
          <div className="mb-4 flex flex-wrap gap-2.5">
            <Badge tone={riskTone(notice.risk)}>{notice.risk}</Badge>
            <Badge tone={statusTone(notice.status)}>{notice.status}</Badge>
            <Tag>{notice.section}</Tag>
            <Tag>{notice.type}</Tag>
          </div>

          <section className="mb-[18px]">
            <h3 className="mb-2.5 border-b border-border2 pb-[5px] text-[10.5px] font-bold uppercase tracking-[1px] text-text3">
              Notice Information
            </h3>
            <DetailRow label="Notice ID" mono>
              {notice.id}
            </DetailRow>
            <DetailRow label="GSTIN" mono>
              {notice.gstin}
            </DetailRow>
            <DetailRow label="State">
              {notice.state} — {notice.city}
            </DetailRow>
            <DetailRow label="Financial Year" mono>
              {notice.fy}
            </DetailRow>
            <DetailRow label="Notice Type">
              {notice.type} — {notice.label}
            </DetailRow>
            <DetailRow label="Filed Date">{notice.filed}</DetailRow>
            <DetailRow label="Tax Demand">
              <span className={amountTone(notice.amount)}>
                {rupees(notice.amount)}
              </span>
            </DetailRow>
            <DetailRow label="Response Deadline">
              <span className={`font-mono ${deadlineTone(notice.dueInDays)}`}>
                {notice.dueInDays < 0
                  ? `${Math.abs(notice.dueInDays)} DAYS OVERDUE`
                  : `${notice.dueInDays} DAYS REMAINING`}
              </span>
            </DetailRow>
          </section>

          <section className="mb-[18px]">
            <h3 className="mb-2.5 border-b border-border2 pb-[5px] text-[10.5px] font-bold uppercase tracking-[1px] text-text3">
              Consultant Handling This Case
            </h3>
            <ConsultantCard consultant={notice.consultant} />
          </section>

          <section>
            <h3 className="mb-2.5 border-b border-border2 pb-[5px] text-[10.5px] font-bold uppercase tracking-[1px] text-text3">
              Quick Actions
            </h3>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  router.push("/notice-workbench");
                }}
                className="flex h-8 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-app border border-accent bg-accent text-[11.5px] font-semibold text-white hover:opacity-90"
              >
                📬 Draft Response
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  router.push("/litigation-spine");
                }}
                className="flex h-8 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-app border border-border bg-surface2 text-[11.5px] font-semibold text-text2 hover:border-accent hover:text-accent"
              >
                ◈ View Spine
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 flex h-8 w-full cursor-pointer items-center justify-center gap-1.5 rounded-app border border-green bg-green text-[11.5px] font-semibold text-white hover:opacity-90"
            >
              ✓ Approve &amp; Send AI Response
            </button>
          </section>
        </div>
      </aside>
    </>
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
