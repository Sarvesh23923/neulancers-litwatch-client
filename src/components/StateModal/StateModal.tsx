"use client";

import { MapPin } from "lucide-react";
import Modal from "@/components/Modal/Modal";
import Table, { type TableColumn } from "@/components/Table/Table";
import Badge from "@/components/ui/Badge";
import ConsultantCard from "@/components/ui/ConsultantCard";
import Tag from "@/components/ui/Tag";
import {
  amountTone,
  deadlineLabel,
  deadlineTone,
  riskTone,
  rupees,
  statusTone,
  type Notice,
  type StateLocation,
} from "@/constants/notices";
import { useClientNotices } from "@/hooks/useClientNotices";

type StateModalProps = {
  state: StateLocation | null;
  onClose: () => void;
  onSelectNotice: (notice: Notice) => void;
};

const columns: TableColumn<Notice>[] = [
  {
    header: "Notice ID",
    render: (notice) => (
      <span className="rounded border border-accent/20 bg-accent-dim px-2 py-0.5 font-mono text-[11px] font-bold text-accent">
        {notice.id}
      </span>
    ),
  },
  {
    header: "Section",
    render: (notice) => <Tag>{notice.section}</Tag>,
    cellClassName: "whitespace-nowrap",
  },
  {
    header: "Type",
    render: (notice) => notice.type,
    cellClassName: "whitespace-nowrap text-[11px] text-text",
  },
  {
    header: "FY",
    render: (notice) => notice.fy,
    cellClassName: "whitespace-nowrap font-mono text-[11px] text-text",
  },
  {
    header: "Demand",
    render: (notice) => rupees(notice.amount),
    cellClassName: (notice) =>
      `whitespace-nowrap font-mono font-bold ${amountTone(notice.amount)}`,
  },
  {
    header: "Due",
    render: (notice) => deadlineLabel(notice.dueInDays),
    cellClassName: (notice) =>
      `whitespace-nowrap font-mono text-[11px] font-bold ${deadlineTone(
        notice.dueInDays
      )}`,
  },
  {
    header: "Risk",
    render: (notice) => <Badge tone={riskTone(notice.risk)}>{notice.risk}</Badge>,
  },
  {
    header: "Status",
    render: (notice) => (
      <Badge tone={statusTone(notice.status)}>{notice.status}</Badge>
    ),
  },
];

export default function StateModal({
  state,
  onClose,
  onSelectNotice,
}: StateModalProps) {
  const { allNotices } = useClientNotices();

  if (!state) return null;

  const stateNotices = allNotices.filter(
    (notice) => notice.state === state.name
  );

  return (
    <Modal>
      <div className="flex shrink-0 items-center justify-between gap-3 rounded-t-[14px] border-b border-border bg-surface2 px-[22px] py-[18px]">
        <h2 className="text-[16px] font-bold text-text">
          {state.name} — {state.city} — {state.gstin}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-app border border-border bg-surface text-[16px] text-text2 hover:border-red hover:text-red"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-[18px]">
        <div className="mb-4 flex flex-wrap gap-3">
          <Badge tone={riskTone(state.risk)}>{state.risk} risk</Badge>
          <Tag>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" strokeWidth={2} /> {state.city}
            </span>
          </Tag>
          <Tag mono>{state.gstin}</Tag>
        </div>

        <ConsultantCard consultant={state.consultant} />

        <div className="mb-2 mt-3 text-[11px] font-bold uppercase tracking-wide text-text3">
          All Notices in {state.name} ({stateNotices.length})
        </div>

        {stateNotices.length === 0 ? (
          <p className="rounded-app border border-border2 bg-surface2 p-3 text-[12px] text-text3">
            No notices loaded for this state yet.
          </p>
        ) : (
          <Table
            columns={columns}
            rows={stateNotices}
            rowKey={(notice) => notice.id}
            onRowClick={onSelectNotice}
          />
        )}
      </div>
    </Modal>
  );
}
