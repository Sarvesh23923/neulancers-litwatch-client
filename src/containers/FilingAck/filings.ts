export type FilingStatus = "filed" | "approved" | "pending";

export type Filing = {
  id: string;
  client: string;
  type: string;
  reply: string;
  status: FilingStatus;
  arn: string;
  filed: string;
  ack: string;
  by: string;
};

export const filings: Filing[] = [
  {
    id: "MH2023DRC001",
    client: "Mahindra Agri",
    type: "DRC-01",
    reply: "DRC-06",
    status: "filed",
    arn: "AD270726001284K",
    filed: "22 Jul 2026",
    ack: "Received 23 Jul",
    by: "CA Naveen Raj",
  },
  {
    id: "GJ2024ASMT004",
    client: "Tata Chemicals",
    type: "ASMT-10",
    reply: "ASMT-11",
    status: "filed",
    arn: "AD240726000917B",
    filed: "19 Jul 2026",
    ack: "Received 19 Jul",
    by: "CA Naveen Raj",
  },
  {
    id: "MH2024ASMT011",
    client: "Mahindra Agri",
    type: "ASMT-10",
    reply: "ASMT-11",
    status: "approved",
    arn: "—",
    filed: "—",
    ack: "Awaiting filing",
    by: "CA Naveen Raj",
  },
  {
    id: "TN2024GSTR3A",
    client: "Mahindra Agri",
    type: "GSTR-3A",
    reply: "Pending return",
    status: "approved",
    arn: "—",
    filed: "—",
    ack: "Awaiting filing",
    by: "CA Naveen Raj",
  },
  {
    id: "KA2023DRC007",
    client: "Tata Chemicals",
    type: "DRC-07",
    reply: "APL-01",
    status: "pending",
    arn: "—",
    filed: "—",
    ack: "Appeal window to 04 Oct",
    by: "—",
  },
];

// three-state register: filed (closed), approved (ready to submit), pending
// (reply not drafted yet) — mirrors the filed/approved/pending values above
export function filingStatusTone(status: FilingStatus) {
  if (status === "filed") return "bg-green/10 text-green";
  if (status === "approved") return "bg-gold/10 text-gold";
  return "bg-surface2 text-text3";
}

export function filingStatusLabel(status: FilingStatus) {
  if (status === "filed") return "Filed";
  if (status === "approved") return "Ready to file";
  return "Not yet drafted";
}
