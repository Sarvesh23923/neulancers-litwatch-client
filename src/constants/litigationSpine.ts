import type { ClientKey } from "./notices";

// ═══════════════════════════════════════════════════════════════════════════
// LITIGATION SPINE — data model
//
// Every GST matter follows one of a handful of statutory progressions — a
// scrutiny goes ASMT-10 → ASMT-11 → ASMT-12, a demand goes DRC-01A → DRC-01
// → DRC-06 → hearing → DRC-07, and so on. `FLOWS` encodes those six
// progressions (generic — not client-specific); `SPINE_CASES` is one matter
// per client (three for masl/tcl) placed somewhere along its flow, mirroring
// the shape of a real case tracker without a backend behind it.
// ═══════════════════════════════════════════════════════════════════════════

export type FlowKey = "scrutiny" | "demand" | "appeal" | "registration" | "detention" | "nonfiler";

export type FlowStep = { form: string; label: string; window: string };
export type FlowFork = {
  afterStep: number;
  title: string;
  arms: Array<{ form: string; detail: string; favourable?: boolean }>;
};
export type Flow = { name: string; steps: FlowStep[]; fork?: FlowFork };

export const FLOWS: Record<FlowKey, Flow> = {
  scrutiny: {
    name: "Scrutiny of returns · Section 61",
    steps: [
      { form: "ASMT-10", label: "Discrepancy notice", window: "30 days to reply" },
      { form: "ASMT-11", label: "Reply filed", window: "within 30 days" },
      { form: "ASMT-12", label: "Acceptance order", window: "closes the matter" },
    ],
    fork: {
      afterStep: 1,
      title: "After the reply, the officer may",
      arms: [
        { form: "ASMT-12", detail: "Accept the explanation — matter closes", favourable: true },
        { form: "DRC-01A / DRC-01", detail: "Proceed to demand under s.73 or 74" },
      ],
    },
  },
  demand: {
    name: "Determination of tax · Section 73 / 74",
    steps: [
      { form: "DRC-01A", label: "Pre-SCN intimation", window: "30 days before SCN" },
      { form: "DRC-01", label: "Show cause notice", window: "30 days to reply" },
      { form: "DRC-06", label: "Reply filed", window: "within 30 days" },
      { form: "Hearing", label: "Personal hearing", window: "as scheduled" },
      { form: "DRC-07", label: "Adjudication order", window: "demand crystallised" },
    ],
    fork: {
      afterStep: 4,
      title: "After the order, the taxpayer may",
      arms: [
        { form: "DRC-03", detail: "Pay the demand — matter closes", favourable: true },
        { form: "DRC-08", detail: "Seek rectification under s.161 — within 6 months" },
        { form: "APL-01", detail: "Appeal to the Appellate Authority — 3 months, extendable by 1" },
        { form: "DRC-09+", detail: "If unpaid, recovery proceedings follow under s.79" },
      ],
    },
  },
  appeal: {
    name: "Appeal · Section 107 / 112 / 117",
    steps: [
      { form: "DRC-07", label: "Order appealed", window: "appeal window opens" },
      { form: "APL-01", label: "Appeal filed", window: "3 months + 1 condonable" },
      { form: "APL-02", label: "Acknowledgement", window: "on filing" },
      { form: "APL-04", label: "Appellate order", window: "summary of demand" },
      { form: "APL-05", label: "Tribunal appeal", window: "3 months + 3 condonable" },
      { form: "APL-08", label: "High Court", window: "180 days from order" },
    ],
  },
  registration: {
    name: "Cancellation of registration · Section 29",
    steps: [
      { form: "REG-17", label: "Cancellation SCN", window: "7 days to reply" },
      { form: "REG-18", label: "Reply filed", window: "within 7 days" },
      { form: "REG-20", label: "Proceedings dropped", window: "registration retained" },
    ],
    fork: {
      afterStep: 1,
      title: "After the reply, the officer may",
      arms: [
        { form: "REG-20", detail: "Drop the proceedings — registration retained", favourable: true },
        { form: "REG-19", detail: "Cancel the registration — REG-21 revocation within 30 days" },
      ],
    },
  },
  detention: {
    name: "Detention of goods · Section 129",
    steps: [
      { form: "MOV-06", label: "Detention order", window: "goods detained" },
      { form: "MOV-07", label: "Notice of tax & penalty", window: "7 days to reply" },
      { form: "MOV-09", label: "Demand order", window: "after reply or hearing" },
      { form: "Release", label: "Goods released", window: "on payment" },
    ],
    fork: {
      afterStep: 2,
      title: "If the demand is not met",
      arms: [
        { form: "MOV-11", detail: "Confiscation under s.130" },
        { form: "APL-01", detail: "Appeal against the order — 3 months" },
      ],
    },
  },
  nonfiler: {
    name: "Return defaulter · Section 46",
    steps: [
      { form: "GSTR-3A", label: "Notice to defaulter", window: "15 days to file" },
      { form: "Return", label: "Return filed", window: "matter closes" },
    ],
    fork: {
      afterStep: 0,
      title: "If the return is not filed",
      arms: [
        { form: "ASMT-13", detail: "Best judgment assessment under s.62" },
        { form: "ASMT-17", detail: "Withdrawal if the return is filed within 30 days of the order", favourable: true },
      ],
    },
  },
};

// generic stages — honest across families, so the summary strip can group
// very different flows under one bar
export type StageKey = "notice" | "reply" | "hearing" | "order" | "appeal" | "closed";

export const STAGES: Array<{ key: StageKey; name: string; detail: string }> = [
  { key: "notice", name: "Notice received", detail: "Awaiting review or reply" },
  { key: "reply", name: "Reply prepared", detail: "Drafted or filed" },
  { key: "hearing", name: "Hearing", detail: "Scheduled or heard" },
  { key: "order", name: "Order issued", detail: "Adjudicated" },
  { key: "appeal", name: "Appeal", detail: "Before appellate forum" },
  { key: "closed", name: "Closed", detail: "Concluded" },
];

// which generic stage each flow step belongs to, by index
const STAGE_MAP: Record<FlowKey, StageKey[]> = {
  scrutiny: ["notice", "reply", "closed"],
  demand: ["notice", "notice", "reply", "hearing", "order"],
  appeal: ["order", "appeal", "appeal", "appeal", "appeal", "appeal"],
  registration: ["notice", "reply", "closed"],
  detention: ["notice", "notice", "order", "closed"],
  nonfiler: ["notice", "closed"],
};

export type SpineCase = {
  id: string;
  clientKey: ClientKey;
  clientName: string;
  flow: FlowKey;
  section: string;
  demand: number;
  at: number;
  state: string;
  dates: string[];
  deadline: string;
  daysLeft: number | null;
  action: string;
  next: string;
  closed?: boolean;
  critical?: boolean;
};

export function stageOf(matterCase: SpineCase): StageKey {
  if (matterCase.closed) return "closed";
  return STAGE_MAP[matterCase.flow][matterCase.at] ?? "notice";
}

export const SPINE_CASES: SpineCase[] = [
  {
    id: "MH2023DRC001",
    clientKey: "masl",
    clientName: "Mahindra Agri Solutions",
    flow: "demand",
    section: "Section 74",
    demand: 43560000,
    at: 2,
    state: "Maharashtra",
    dates: ["02 Jun 2026", "02 Jul 2026", "—", "—", "—"],
    deadline: "03 Aug 2026",
    daysLeft: 8,
    action: "Reply drafted and verified — awaiting your approval",
    next: "File DRC-06 on the portal, then record the ARN",
  },
  {
    id: "MH2024ASMT001",
    clientKey: "masl",
    clientName: "Mahindra Agri Solutions",
    flow: "scrutiny",
    section: "Section 61",
    demand: 3042000,
    at: 0,
    state: "Maharashtra",
    dates: ["14 Jul 2026", "—", "—"],
    deadline: "15 Aug 2026",
    daysLeft: 20,
    action: "Two extraction fields flagged for review",
    next: "Resolve the flagged fields, then draft ASMT-11",
  },
  {
    id: "KA2024MOV07",
    clientKey: "masl",
    clientName: "Mahindra Agri Solutions",
    flow: "detention",
    section: "Section 129(3)",
    demand: 172000,
    at: 1,
    state: "Karnataka",
    dates: ["20 Jul 2026", "20 Jul 2026", "—", "—"],
    deadline: "27 Jul 2026",
    daysLeft: 1,
    action: "E-way bill number illegible on the scan",
    next: "Confirm the e-way bill particulars, then reply within the 7-day window",
    critical: true,
  },
  {
    id: "GJ2022DRC007",
    clientKey: "tcl",
    clientName: "Tata Chemicals",
    flow: "appeal",
    section: "Section 107",
    demand: 12400000,
    at: 1,
    state: "Gujarat",
    dates: ["05 Jul 2026", "22 Jul 2026", "23 Jul 2026", "—", "—", "—"],
    deadline: "04 Oct 2026",
    daysLeft: 70,
    action: "APL-01 filed 22 Jul, acknowledged 23 Jul",
    next: "Await the appellate order in APL-04",
  },
  {
    id: "GJ2024REG017",
    clientKey: "tcl",
    clientName: "Tata Chemicals",
    flow: "registration",
    section: "Section 29",
    demand: 0,
    at: 2,
    state: "Gujarat",
    dates: ["12 Jul 2026", "17 Jul 2026", "24 Jul 2026"],
    deadline: "—",
    daysLeft: null,
    action: "REG-20 issued — proceedings dropped, registration retained",
    next: "Matter closed",
    closed: true,
  },
  {
    id: "TN2024GSTR3A",
    clientKey: "tcl",
    clientName: "Tata Chemicals",
    flow: "nonfiler",
    section: "Section 46",
    demand: 10000,
    at: 0,
    state: "Tamil Nadu",
    dates: ["23 Jul 2026", "—"],
    deadline: "07 Aug 2026",
    daysLeft: 12,
    action: "GSTR-3B for June 2026 not yet filed",
    next: "File the pending return before the window closes",
  },
  {
    id: "MH2024DRC01KAE",
    clientKey: "kae",
    clientName: "Konkan Agro Exports",
    flow: "demand",
    section: "Section 73",
    demand: 8420000,
    at: 1,
    state: "Maharashtra",
    dates: ["03 Jul 2026", "10 Jul 2026", "—", "—", "—"],
    deadline: "09 Aug 2026",
    daysLeft: 14,
    action: "SCN under review — one demand figure flagged against the annexure",
    next: "Resolve the flagged field, then draft the DRC-06 reply",
  },
  {
    id: "TS2024ASMT10NPL",
    clientKey: "npl",
    clientName: "Nilgiri Pharma",
    flow: "scrutiny",
    section: "Section 61",
    demand: 5340000,
    at: 1,
    state: "Telangana",
    dates: ["02 Jun 2026", "22 Jun 2026", "—"],
    deadline: "Pending departmental response",
    daysLeft: null,
    action: "Reply filed 22 Jun 2026. Awaiting the officer's response.",
    next: "Await ASMT-12 or a further demand notice",
  },
  {
    id: "OD2024MOV07DSW",
    clientKey: "dsw",
    clientName: "Deccan Steel",
    flow: "detention",
    section: "Section 129",
    demand: 1120000,
    at: 1,
    state: "Odisha",
    dates: ["08 Jun 2026", "09 Jun 2026", "—", "—"],
    deadline: "16 Jun 2026",
    daysLeft: 1,
    action: "Detention notice served — reply due within the 7-day window",
    next: "File the reply before the window closes to avoid MOV-09",
    critical: true,
  },
  {
    id: "TN2024REG017VTX",
    clientKey: "vtx",
    clientName: "Vasavi Textile",
    flow: "registration",
    section: "Section 29",
    demand: 0,
    at: 2,
    state: "Tamil Nadu",
    dates: ["01 Jul 2026", "06 Jul 2026", "12 Jul 2026"],
    deadline: "—",
    daysLeft: null,
    action: "REG-20 issued — proceedings dropped, registration retained",
    next: "Matter closed",
    closed: true,
  },
  {
    id: "MP2024GSTR3AGAC",
    clientKey: "gac",
    clientName: "Godavari Auto",
    flow: "nonfiler",
    section: "Section 46",
    demand: 8000,
    at: 0,
    state: "Madhya Pradesh",
    dates: ["18 Jul 2026", "—"],
    deadline: "02 Aug 2026",
    daysLeft: 9,
    action: "GSTR-3B for June 2026 not yet filed",
    next: "File the pending return before the window closes",
  },
];
