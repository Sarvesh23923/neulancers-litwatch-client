import type { ClientKey } from "./notices";

// ═══════════════════════════════════════════════════════════════════════════
// NOTICE WORKBENCH — data model
//
// The workbench walks one matter through the seven stages every notice goes
// through here: what the portal returned, what was read off the document,
// deterministic checks + risk scoring, reconciliation against the client's
// own returns, a generated reply, your approval, and finally recording the
// portal filing. Everything below is mock data — one authored matter per
// client (masl gets two, to keep the two richest examples visible) — but the
// shape mirrors what a real extraction/validation pipeline would hand back.
// ═══════════════════════════════════════════════════════════════════════════

export type WorkbenchStageDescriptor = {
  n: number;
  title: string;
  subtitle: string;
  /** stages 1/3/7 run on fixed rules, not a model — worth flagging in the UI */
  deterministic?: boolean;
};

export const WSTAGES: WorkbenchStageDescriptor[] = [
  { n: 1, title: "API check", subtitle: "Retrieval verified", deterministic: true },
  { n: 2, title: "Extraction", subtitle: "Classified and read" },
  { n: 3, title: "Validation", subtitle: "Checks and risk mapping", deterministic: true },
  { n: 4, title: "Analysis", subtitle: "Reconciled against returns" },
  { n: 5, title: "Drafting", subtitle: "Reply generated" },
  { n: 6, title: "Review", subtitle: "Your approval" },
  { n: 7, title: "Submission", subtitle: "Filed on the portal", deterministic: true },
];

// below 0.70 reads red (must be resolved before drafting), 0.70–0.94 reads
// gold (cleared, but worth a glance), 0.95+ reads green
export function confidenceTone(confidence: number) {
  if (confidence >= 0.95) return "bg-green/12 text-green";
  if (confidence >= 0.7) return "bg-gold/12 text-gold";
  return "bg-red/12 text-red";
}

export type WorkbenchDocRole = "main" | "supp";

export type DocFacsimile =
  | {
      kind: "notice";
      seal: string[];
      formTitle: string;
      caption: string;
      fields: Array<[string, string]>;
      paragraphs: string[];
      table?: { columns: string[]; rows: string[][] };
      signature: string[];
    }
  | {
      kind: "annexure";
      caption: string;
      columns: string[];
      rows: string[][];
      note?: string;
    }
  | {
      kind: "evidence";
      caption: string;
      intro: string;
      columns: string[];
      rows: string[][];
      note?: string;
    };

export type WorkbenchDoc = {
  name: string;
  role: WorkbenchDocRole;
  docType: string;
  pages: number;
  facsimile: DocFacsimile;
};

export type WorkbenchField = {
  label: string;
  value: string;
  confidence: number;
  source: string;
  needsFix?: boolean;
  note?: string;
  check?: string;
};

export type WorkbenchIssue = { category: string; amount: number; text: string };

export type WorkbenchRiskFactor = { label: string; detail: string; points: string };
export type WorkbenchRisk = { score: number; band: string; factors: WorkbenchRiskFactor[] };

export type ReconciliationRow = { cells: string[]; negative?: boolean; total?: boolean };
export type WorkbenchFinding = { tone: "good" | "warn" | "neutral"; lead: string; text: string };

export type WorkbenchAnalysis = {
  source: string;
  title: string;
  columns: string[];
  rows: ReconciliationRow[];
  findings: WorkbenchFinding[];
  history: Array<{ ok: boolean; text: string }>;
  priorMatters: Array<{ id: string; text: string }>;
  conclusion: string;
};

export type DraftParagraph = { text: string; gap?: boolean };
export type DraftSection = { heading: string; paragraphs: DraftParagraph[] };

// "review" — extraction still has flagged fields, no draft yet. "draft" —
// fields confirmed, a reply has been generated and is ready for your review.
export type WorkbenchStage = "review" | "draft";

export type WorkbenchMatter = {
  id: string;
  clientKey: ClientKey;
  clientName: string;
  clientShort: string;
  form: string;
  provision: string;
  replyForm: string;
  windowDays: number;
  playbook: string;
  gstin: string;
  arn: string;
  alertCode: string;
  issued: string;
  served: string;
  due: string;
  daysLeft: number;
  taxPeriod: string;
  stage: WorkbenchStage;
  confidence: number;
  demand: { tax: number; interest: number; penalty: number };
  docs: WorkbenchDoc[];
  fields: WorkbenchField[];
  issues: WorkbenchIssue[];
  risk: WorkbenchRisk;
  analysis?: WorkbenchAnalysis;
  draft: DraftSection[];
};

const pendingDraft: DraftSection[] = [
  { heading: "To", paragraphs: [{ text: "Generated once the flagged extraction fields below are confirmed." }] },
  {
    heading: "Subject",
    paragraphs: [
      {
        text: "The reply is drafted against confirmed figures only — resolve the flagged fields in the Extraction stage, then continue here.",
      },
    ],
  },
];

export const WB_MATTERS: Record<string, WorkbenchMatter> = {
  MH2024ASMT001: {
    id: "MH2024ASMT001",
    clientKey: "masl",
    clientName: "Mahindra Agri Solutions Limited",
    clientShort: "Mahindra Agri",
    form: "ASMT-10",
    provision: "Section 61",
    replyForm: "ASMT-11",
    windowDays: 30,
    playbook: "ASMT-11 · scrutiny reply (ITC mismatch)",
    gstin: "27AABCM4321K1Z5",
    arn: "AD270726001284K",
    alertCode: "ADJSR_NOTCE_SRSCN",
    issued: "14 Jul 2026",
    served: "16 Jul 2026",
    due: "15 Aug 2026",
    daysLeft: 20,
    taxPeriod: "Apr 2023 – Mar 2024",
    stage: "review",
    confidence: 0.62,
    demand: { tax: 2480000, interest: 314000, penalty: 248000 },
    docs: [
      {
        name: "ASMT-10 Notice.pdf",
        role: "main",
        docType: "Notice",
        pages: 2,
        facsimile: {
          kind: "notice",
          seal: ["GOVT OF", "MAHARASHTRA", "CT DEPT"],
          formTitle: "Form GST ASMT-10",
          caption: "Notice for intimating discrepancies in the return · [See rule 99(1)]",
          fields: [
            ["Reference", "MH2024ASMT001"],
            ["DIN", "DIN20260714MH0892"],
            ["GSTIN", "27AABCM4321K1Z5"],
            ["Name", "MAHINDRA AGRI SOLUTIONS LIMITED"],
            ["Tax period", "April 2023 to March 2024"],
            ["Date", "14-07-2026"],
          ],
          paragraphs: [
            "Sir/Madam,",
            "The return furnished by you for the tax period referred to above has been examined and the following discrepancies are noticed:",
            "1. Input tax credit availed in GSTR-3B exceeds the credit available as per GSTR-2B by ₹28,40,000 for the months of September 2023 and January 2024, particulars of which are annexed.",
            "2. Reverse charge liability on goods transport agency services has not been discharged for four months of the said period.",
            "You are hereby directed to explain the reasons for the aforesaid discrepancies within thirty days of receipt of this notice. If no explanation is received within the said period it will be presumed that you have nothing to say, and proceedings under section 73 or 74 will be initiated without further reference to you.",
          ],
          signature: ["Asst. Commissioner (ST)", "Division III, Pune"],
        },
      },
      {
        name: "Annexure A — ITC mismatch.pdf",
        role: "supp",
        docType: "Annexure",
        pages: 4,
        facsimile: {
          kind: "annexure",
          caption: "Particulars of discrepancy — ASMT-10 dated 14 Jul 2026",
          columns: ["Supplier GSTIN", "Invoice", "Period", "Amount (₹)"],
          rows: [
            ["27AAECS4411L1Z2", "STL/23-24/0918", "Sep 2023", "11,24,000"],
            ["27AABCT9087F1ZP", "TCX/1142", "Sep 2023", "3,86,000"],
            ["27AAGCP2210H1ZL", "PLW/23/774", "Jan 2024", "3,50,000"],
            ["—", "GTA freight · 12 challans", "Various", "6,20,000"],
          ],
          note: "Rows sum to ₹24,80,000. The figure carried to page 2 of the notice reads ₹28,40,000.",
        },
      },
      {
        name: "Annexure B — supplier list.xlsx",
        role: "supp",
        docType: "Annexure",
        pages: 1,
        facsimile: {
          kind: "annexure",
          caption: "Suppliers referenced in Annexure A",
          columns: ["Supplier GSTIN", "Invoice", "Period", "Amount (₹)"],
          rows: [
            ["27AAECS4411L1Z2", "STL/23-24/0918", "Sep 2023", "11,24,000"],
            ["27AABCT9087F1ZP", "TCX/1142", "Sep 2023", "3,86,000"],
            ["27AAGCP2210H1ZL", "PLW/23/774", "Jan 2024", "3,50,000"],
          ],
        },
      },
    ],
    fields: [
      { label: "GSTIN", value: "27AABCM4321K1Z5", confidence: 0.99, source: "Page 1 · header", check: "Checksum valid" },
      { label: "Legal name", value: "MAHINDRA AGRI SOLUTIONS LIMITED", confidence: 0.97, source: "Page 1 · header" },
      { label: "Notice form", value: "ASMT-10", confidence: 0.99, source: "Page 1 · title", check: "Matches portal alert code" },
      { label: "Provision cited", value: "Section 61, CGST Act 2017", confidence: 0.98, source: "Page 1 · title", check: "Valid for this form" },
      { label: "DIN", value: "DIN20260714MH0892", confidence: 0.96, source: "Page 1 · header" },
      { label: "Date of issue", value: "14/07/2026", confidence: 0.98, source: "Page 1 · footer" },
      { label: "Date of service", value: "16/07/2026", confidence: 0.94, source: "Portal record" },
      {
        label: "Tax demanded",
        value: "₹28,40,000",
        confidence: 0.48,
        source: "Page 2 · annexure total",
        needsFix: true,
        note: "Page 2 total reads ₹28,40,000; the annexure rows sum to ₹24,80,000. One figure is misread — confirm which stands.",
      },
      { label: "Interest", value: "₹3,14,000", confidence: 0.95, source: "Page 2 · table" },
      { label: "Penalty", value: "₹2,48,000", confidence: 0.93, source: "Page 2 · table" },
      { label: "Tax period", value: "Apr 2023 – Mar 2024", confidence: 0.96, source: "Page 1 · body" },
      { label: "Reply period stated", value: "within 30 days of receipt", confidence: 0.93, source: "Page 2 · body", check: "Matches registry default" },
      { label: "Issuing authority", value: "Asst. Commissioner, Div. III, Pune", confidence: 0.91, source: "Page 2 · signature" },
      { label: "Personal hearing", value: "Offered on request", confidence: 0.88, source: "Page 2 · body" },
    ],
    issues: [
      {
        category: "ITC mismatch",
        amount: 1860000,
        text: "Credit availed in GSTR-3B exceeds GSTR-2B for Sep 2023 and Jan 2024. The officer alleges credit taken against invoices not uploaded by the suppliers concerned.",
      },
      {
        category: "RCM short payment",
        amount: 620000,
        text: "Reverse charge on goods transport agency freight not discharged for four months of the period. Twelve challans listed in Annexure A.",
      },
    ],
    risk: {
      score: 72,
      band: "High",
      factors: [
        { label: "Demand against turnover", detail: "₹30.4L on ₹142 Cr — 0.2%", points: "+10" },
        { label: "Section severity", detail: "s.61 scrutiny, pre-demand", points: "+12" },
        { label: "Days to deadline", detail: "20 days remaining", points: "+14" },
        { label: "Stage", detail: "Notice stage, not adjudicated", points: "+8" },
        { label: "History", detail: "Second ITC-mismatch notice on this GSTIN", points: "+28" },
      ],
    },
    analysis: {
      source: "GSTR-2B, GSTR-3B, purchase register · Apr 2023 – Mar 2024",
      title: "ITC claimed in GSTR-3B against GSTR-2B",
      columns: ["Month", "GSTR-3B claimed", "GSTR-2B available", "Difference"],
      rows: [
        { cells: ["Sep 2023", "18,42,000", "15,88,000", "2,54,000"], negative: true },
        { cells: ["Jan 2024", "12,60,000", "11,54,000", "1,06,000"], negative: true },
        { cells: ["Other 10 months", "1,84,20,000", "1,84,20,000", "—"] },
        { cells: ["Total", "2,15,22,000", "2,11,62,000", "3,60,000"], negative: true, total: true },
      ],
      findings: [
        {
          tone: "good",
          lead: "₹1,74,000 is a timing difference.",
          text: "Three supplier invoices were uploaded late by the suppliers and appeared in GSTR-2B of the following month. Credit was correctly available, merely reported in a different period.",
        },
        {
          tone: "warn",
          lead: "₹1,86,000 remains unreconciled.",
          text: "Two suppliers have not filed GSTR-1 for the period. Credit on these invoices is at risk unless the suppliers regularise.",
        },
        {
          tone: "neutral",
          lead: "RCM of ₹62,000 appears discharged.",
          text: "Twelve GTA challans traced in the cash ledger for Oct 2023 – Jan 2024. The officer appears to have missed these payments.",
        },
      ],
      history: [
        { ok: true, text: "All GSTR-1 and GSTR-3B returns filed on time for the period" },
        { ok: true, text: "No late fee or interest outstanding" },
        { ok: false, text: "Two suppliers non-compliant — recurring across three periods" },
      ],
      priorMatters: [
        { id: "MH2022ASMT004", text: "ITC mismatch, FY 2021-22 — accepted in ASMT-12 on the same reconciliation ground" },
        { id: "MH2023DRC001", text: "s.74 SCN, FY 2022-23 — currently at reply stage" },
      ],
      conclusion:
        "Of the ₹2,48,000 alleged, ₹1,74,000 is a timing difference and ₹62,000 of RCM was already paid. Only ₹1,86,000 is genuinely at issue, and that turns on supplier non-compliance rather than any default by the client. The reply argues the reconciliation and encloses the cash ledger extract for the RCM.",
    },
    draft: pendingDraft,
  },

  KA2024MOV07: {
    id: "KA2024MOV07",
    clientKey: "masl",
    clientName: "Mahindra Agri Solutions Limited",
    clientShort: "Mahindra Agri",
    form: "MOV-07",
    provision: "Section 129(3)",
    replyForm: "—",
    windowDays: 7,
    playbook: "Detention reply · s.129",
    gstin: "29AABCM4321K1Z9",
    arn: "AD290726000441P",
    alertCode: "IETCS_NOTCE_MOV07",
    issued: "20 Jul 2026",
    served: "20 Jul 2026",
    due: "27 Jul 2026",
    daysLeft: 1,
    taxPeriod: "20 Jul 2026",
    stage: "review",
    confidence: 0.68,
    demand: { tax: 86000, interest: 0, penalty: 86000 },
    docs: [
      {
        name: "MOV-07 Detention Notice.pdf",
        role: "main",
        docType: "Notice",
        pages: 2,
        facsimile: {
          kind: "notice",
          seal: ["GOVT OF", "KARNATAKA", "CT DEPT"],
          formTitle: "Form GST MOV-07",
          caption: "Notice under section 129(3) of the CGST Act, 2017",
          fields: [
            ["Reference", "KA2024MOV07"],
            ["GSTIN", "29AABCM4321K1Z9"],
            ["Date", "20-07-2026"],
          ],
          paragraphs: [
            "Whereas the conveyance bearing registration number MH-14-GH-2281 was intercepted on 20 July 2026 and the e-way bill number [illegible] accompanying the consignment was found to have expired in transit;",
            "And whereas the goods and conveyance have been detained under section 129(1);",
            "You are hereby required to show cause within seven days from the date of service of this notice as to why the tax and penalty proposed below should not be payable:",
          ],
          table: { columns: ["Particulars", "Amount (₹)"], rows: [["Tax", "86,000"], ["Penalty u/s 129(3)", "86,000"]] },
          signature: ["Proper Officer", "Enforcement, Bengaluru"],
        },
      },
    ],
    fields: [
      { label: "GSTIN", value: "29AABCM4321K1Z9", confidence: 0.97, source: "Page 1 · header", check: "Checksum valid" },
      { label: "Notice form", value: "MOV-07", confidence: 0.99, source: "Page 1 · title", check: "Matches portal alert code" },
      { label: "Provision cited", value: "Section 129(3), CGST Act 2017", confidence: 0.96, source: "Page 1 · title" },
      { label: "Date of issue", value: "20/07/2026", confidence: 0.98, source: "Page 1 · footer" },
      { label: "Reply period stated", value: "7 days from service", confidence: 0.94, source: "Page 2 · body", check: "Matches registry — critical window" },
      { label: "Tax and penalty", value: "₹86,000 + ₹86,000", confidence: 0.92, source: "Page 2 · table" },
      {
        label: "Conveyance number",
        value: "MH-14-GH-2281",
        confidence: 0.71,
        source: "Page 1 · body",
        needsFix: true,
        note: "Two characters partially legible on the scan. Confirm against the e-way bill.",
      },
      {
        label: "E-way bill number",
        value: "illegible",
        confidence: 0.34,
        source: "Page 1 · body",
        needsFix: true,
        note: "Not readable. Required to establish the transport particulars in the reply.",
      },
    ],
    issues: [
      {
        category: "E-way bill expiry",
        amount: 172000,
        text: "Conveyance intercepted with an e-way bill that had expired in transit. The officer proposes tax and an equal penalty under section 129(3).",
      },
    ],
    risk: {
      score: 94,
      band: "Critical",
      factors: [
        { label: "Demand against turnover", detail: "₹1.72L — small, but goods held", points: "+6" },
        { label: "Section severity", detail: "s.129(3) — detention, goods immobilised", points: "+26" },
        { label: "Days to deadline", detail: "1 day remaining", points: "+40" },
        { label: "Stage", detail: "Notice stage, goods in detention", points: "+16" },
        { label: "History", detail: "First detention for this GSTIN", points: "+6" },
      ],
    },
    draft: pendingDraft,
  },

  GJ2023DRC001TCL: {
    id: "GJ2023DRC001TCL",
    clientKey: "tcl",
    clientName: "Tata Chemicals Limited",
    clientShort: "Tata Chemicals",
    form: "DRC-01",
    provision: "Section 74",
    replyForm: "DRC-06",
    windowDays: 30,
    playbook: "DRC-06 · SCN reply (s.74 challenge)",
    gstin: "24AATCT6825E1ZM",
    arn: "AD240726000917B",
    alertCode: "ADJDT_NOTCE_DTSCN",
    issued: "02 Jul 2026",
    served: "04 Jul 2026",
    due: "03 Aug 2026",
    daysLeft: 8,
    taxPeriod: "Apr 2022 – Mar 2023",
    stage: "draft",
    confidence: 0.96,
    demand: { tax: 19800000, interest: 3960000, penalty: 19800000 },
    docs: [
      {
        name: "DRC-01 Show Cause Notice.pdf",
        role: "main",
        docType: "Notice",
        pages: 6,
        facsimile: {
          kind: "notice",
          seal: ["GOVT OF", "GUJARAT", "CT DEPT"],
          formTitle: "Form GST DRC-01",
          caption: "Summary of Show Cause Notice · [See rule 142(1)(a)]",
          fields: [
            ["Reference", "GJ2023DRC001TCL"],
            ["GSTIN", "24AATCT6825E1ZM"],
            ["Name", "TATA CHEMICALS LIMITED"],
            ["Section", "Section 74"],
            ["Tax period", "April 2022 to March 2023"],
          ],
          paragraphs: [
            "Whereas on examination of the returns furnished and the records maintained, it appears that outward supplies have been under-declared for the period stated above;",
            "Tax of ₹1,98,00,000 together with interest of ₹39,60,000 and penalty of ₹1,98,00,000 appears payable.",
            "You are required to show cause within thirty days of receipt of this notice.",
          ],
          table: {
            columns: ["Head", "Tax", "Interest", "Penalty"],
            rows: [
              ["CGST", "99,00,000", "19,80,000", "99,00,000"],
              ["SGST", "99,00,000", "19,80,000", "99,00,000"],
            ],
          },
          signature: ["Jt. Commissioner", "Bharuch Division"],
        },
      },
      {
        name: "Investigation report.pdf",
        role: "supp",
        docType: "Evidence",
        pages: 14,
        facsimile: {
          kind: "evidence",
          caption: "Enclosed with DRC-01 · 14 pages",
          intro: "Comparison of declared turnover against books for the period under examination.",
          columns: ["Particulars", "Amount (₹)"],
          rows: [
            ["Turnover per books", "412,60,00,000"],
            ["Turnover per GSTR-1", "408,70,00,000"],
            ["Difference alleged", "3,90,00,000"],
          ],
          note: "No finding of fraud, wilful misstatement or suppression is recorded in this report.",
        },
      },
    ],
    fields: [
      { label: "GSTIN", value: "24AATCT6825E1ZM", confidence: 0.99, source: "Page 1 · header", check: "Checksum valid" },
      { label: "Legal name", value: "TATA CHEMICALS LIMITED", confidence: 0.98, source: "Page 1 · header" },
      { label: "Notice form", value: "DRC-01", confidence: 0.99, source: "Page 1 · title", check: "Matches portal alert code" },
      { label: "Provision cited", value: "Section 74, CGST Act 2017", confidence: 0.97, source: "Page 1 · title", check: "Valid for this form" },
      { label: "Date of issue", value: "02/07/2026", confidence: 0.98, source: "Page 1 · footer" },
      { label: "Tax demanded", value: "₹1,98,00,000", confidence: 0.97, source: "Page 4 · demand table" },
      { label: "Interest", value: "₹39,60,000", confidence: 0.96, source: "Page 4 · demand table" },
      { label: "Penalty", value: "₹1,98,00,000 (100%)", confidence: 0.96, source: "Page 4 · demand table", check: "Consistent with s.74" },
      { label: "Tax period", value: "Apr 2022 – Mar 2023", confidence: 0.97, source: "Page 1 · body" },
      { label: "Reply period stated", value: "within 30 days of receipt", confidence: 0.95, source: "Page 5 · body" },
      { label: "Issuing authority", value: "Jt. Commissioner, Bharuch Division", confidence: 0.94, source: "Page 6 · signature" },
    ],
    issues: [
      {
        category: "Alleged suppression",
        amount: 19800000,
        text: "The officer alleges outward supplies were under-reported for FY 2022-23, invoking section 74. No finding of fraud or wilful misstatement is recorded in the notice — the demand rests on a turnover comparison alone.",
      },
    ],
    risk: {
      score: 88,
      band: "Critical",
      factors: [
        { label: "Demand against turnover", detail: "₹4.36 Cr on ₹412 Cr — 1.1%", points: "+20" },
        { label: "Section severity", detail: "s.74 — fraud alleged, 100% penalty", points: "+30" },
        { label: "Days to deadline", detail: "8 days remaining", points: "+22" },
        { label: "Stage", detail: "SCN issued, adjudication pending", points: "+10" },
        { label: "History", detail: "First s.74 proceeding for this GSTIN", points: "+6" },
      ],
    },
    analysis: {
      source: "GSTR-1, GSTR-3B, books of account · FY 2022-23",
      title: "Turnover declared against books",
      columns: ["Particulars", "Per books", "Per GSTR-1", "Difference"],
      rows: [
        { cells: ["Apr 2022 – Feb 2023", "3,78,90,00,000", "3,78,90,00,000", "—"] },
        { cells: ["March 2023", "33,70,00,000", "29,80,00,000", "3,90,00,000"], negative: true },
        { cells: ["April 2023 (reported)", "—", "3,90,00,000", "—"] },
        { cells: ["Total FY 2022-23", "4,12,60,00,000", "4,08,70,00,000", "3,90,00,000"], negative: true, total: true },
      ],
      findings: [
        {
          tone: "good",
          lead: "The entire difference is a timing difference.",
          text: "Sixteen invoices raised in March 2023 were reported in the GSTR-1 for April 2023. Tax was discharged in full in the April 2023 GSTR-3B.",
        },
        {
          tone: "good",
          lead: "No revenue loss to the exchequer.",
          text: "The tax was paid, one month later than the officer expected. At most this is a reporting delay, not suppression.",
        },
        {
          tone: "warn",
          lead: "A DRC-03 of ₹41,00,000 was paid on 18 Mar 2026.",
          text: "Confirm whether this relates to this period — if so it must be adjusted against the proposed demand.",
        },
      ],
      history: [
        { ok: true, text: "All returns filed within due dates for FY 2022-23" },
        { ok: true, text: "No prior proceedings under s.73 or s.74 for this GSTIN" },
        { ok: true, text: "Tax on the March invoices traced in the April 2023 cash ledger" },
      ],
      priorMatters: [
        { id: "GJ2021ASMT009", text: "Scrutiny, FY 2021-22 — closed with ASMT-12" },
        { id: "GJ2022DRC007", text: "s.73 order, FY 2020-21 — under appeal, APL-01 filed" },
      ],
      conclusion:
        "The entire alleged shortfall is a March-to-April timing difference with the tax fully discharged. Section 74 requires a positive finding of fraud or wilful suppression, and none is recorded in the notice. The reply challenges the invocation of s.74, encloses a month-wise reconciliation, and seeks adjustment of the DRC-03 payment.",
    },
    draft: [
      { heading: "To", paragraphs: [{ text: "The Joint Commissioner of State Tax, Bharuch Division, Gujarat" }] },
      {
        heading: "Subject",
        paragraphs: [
          {
            text: "Reply to show cause notice bearing reference GJ2023DRC001TCL dated 02 Jul 2026, issued under section 74 of the CGST Act 2017 for the period FY 2022-23 — Tata Chemicals Limited, GSTIN 24AATCT6825E1ZM.",
          },
        ],
      },
      {
        heading: "1 · Background",
        paragraphs: [
          {
            text: "A show cause notice in Form DRC-01 was served on 04 July 2026 alleging under-declaration of outward supplies for FY 2022-23 and proposing a demand of ₹1,98,00,000 with interest of ₹39,60,000 and an equivalent penalty.",
          },
        ],
      },
      {
        heading: "2 · Grounds of reply",
        paragraphs: [
          {
            text: "2.1 The invocation of section 74 requires a positive finding of fraud, wilful misstatement or suppression of facts. The notice records no such finding and proceeds solely on a turnover comparison. A demand of this nature is properly assessable, if at all, under section 73.",
          },
          {
            text: "2.2 The alleged shortfall arises from a timing difference. Supplies invoiced in March 2023 were reported in the GSTR-1 for April 2023 and the tax was discharged in full in that month. A month-wise reconciliation is enclosed as Annexure A.",
          },
          {
            text: "2.3 No opportunity of personal hearing was recorded before quantification, contrary to rule 142.",
          },
          {
            text: "2.4 CA TO CONFIRM: whether the voluntary payment of ₹41,00,000 in DRC-03 dated 18 Mar 2026 relates to this period — if so it must be adjusted against the proposed demand.",
            gap: true,
          },
        ],
      },
      {
        heading: "3 · Prayer",
        paragraphs: [
          {
            text: "It is respectfully prayed that the proceedings under section 74 be dropped and, in the alternative, that the demand be re-determined under section 73 after granting a personal hearing and adjusting amounts already paid.",
          },
        ],
      },
      {
        heading: "Enclosures",
        paragraphs: [{ text: "Annexure A — month-wise reconciliation. Annexure B — sixteen tax invoices dated March 2023." }],
      },
    ],
  },

  MH2024DRC01KAE: {
    id: "MH2024DRC01KAE",
    clientKey: "kae",
    clientName: "Konkan Agro Exports Limited",
    clientShort: "Konkan Agro",
    form: "DRC-01",
    provision: "Section 73",
    replyForm: "DRC-06",
    windowDays: 30,
    playbook: "DRC-06 · SCN reply (s.73 short payment)",
    gstin: "27AABCK7789F1Z2",
    arn: "AD270726002210F",
    alertCode: "ADJDT_NOTCE_DTSCN",
    issued: "10 Jul 2026",
    served: "12 Jul 2026",
    due: "09 Aug 2026",
    daysLeft: 14,
    taxPeriod: "Apr 2023 – Mar 2024",
    stage: "review",
    confidence: 0.58,
    demand: { tax: 8420000, interest: 1263000, penalty: 842000 },
    docs: [
      {
        name: "DRC-01 Show Cause Notice.pdf",
        role: "main",
        docType: "Notice",
        pages: 5,
        facsimile: {
          kind: "notice",
          seal: ["GOVT OF", "MAHARASHTRA", "CT DEPT"],
          formTitle: "Form GST DRC-01",
          caption: "Summary of Show Cause Notice · [See rule 142(1)(a)]",
          fields: [
            ["Reference", "MH2024DRC01KAE"],
            ["GSTIN", "27AABCK7789F1Z2"],
            ["Name", "KONKAN AGRO EXPORTS LIMITED"],
            ["Section", "Section 73"],
            ["Tax period", "April 2023 to March 2024"],
          ],
          paragraphs: [
            "Whereas on scrutiny of the returns furnished, tax appears to have been short paid for the period stated above;",
            "Tax of ₹84,20,000 together with interest of ₹12,63,000 and penalty of ₹8,42,000 appears payable.",
            "You are required to show cause within thirty days of receipt of this notice as to why the amount specified should not be recovered.",
          ],
          table: { columns: ["Head", "Amount (₹)"], rows: [["Tax", "84,20,000"], ["Interest", "12,63,000"], ["Penalty", "8,42,000"]] },
          signature: ["Dy. Commissioner (ST)", "Thane Division"],
        },
      },
      {
        name: "Reconciliation Annexure.pdf",
        role: "supp",
        docType: "Annexure",
        pages: 3,
        facsimile: {
          kind: "annexure",
          caption: "Particulars of short payment — DRC-01 dated 10 Jul 2026",
          columns: ["Head", "Per GSTR-1", "Per GSTR-3B", "Amount (₹)"],
          rows: [
            ["Outward tax — Q2 FY24", "1,12,40,000", "1,04,80,000", "7,60,000"],
            ["Outward tax — Q4 FY24", "38,20,000", "37,40,000", "80,000"],
          ],
          note: "Rows sum to ₹8,40,000. Page 2 of the notice carries a total of ₹84,20,000 — a possible decimal-placement misread against the annexure.",
        },
      },
    ],
    fields: [
      { label: "GSTIN", value: "27AABCK7789F1Z2", confidence: 0.98, source: "Page 1 · header", check: "Checksum valid" },
      { label: "Legal name", value: "KONKAN AGRO EXPORTS LIMITED", confidence: 0.97, source: "Page 1 · header" },
      { label: "Notice form", value: "DRC-01", confidence: 0.99, source: "Page 1 · title", check: "Matches portal alert code" },
      { label: "Provision cited", value: "Section 73, CGST Act 2017", confidence: 0.97, source: "Page 1 · title", check: "Valid for this form" },
      { label: "Date of issue", value: "10/07/2026", confidence: 0.97, source: "Page 1 · footer" },
      {
        label: "Tax demanded",
        value: "₹84,20,000",
        confidence: 0.52,
        source: "Page 2 · demand table",
        needsFix: true,
        note: "Annexure rows sum to ₹8,40,000; the demand table on page 2 reads ₹84,20,000. Confirm which figure is the actual proposed demand.",
      },
      { label: "Interest", value: "₹12,63,000", confidence: 0.93, source: "Page 2 · demand table" },
      { label: "Penalty", value: "₹8,42,000", confidence: 0.91, source: "Page 2 · demand table" },
      { label: "Tax period", value: "Apr 2023 – Mar 2024", confidence: 0.95, source: "Page 1 · body" },
      { label: "Reply period stated", value: "within 30 days of receipt", confidence: 0.94, source: "Page 4 · body", check: "Matches registry default" },
      { label: "Issuing authority", value: "Dy. Commissioner (ST), Thane Division", confidence: 0.9, source: "Page 5 · signature" },
    ],
    issues: [
      {
        category: "Output tax short payment",
        amount: 840000,
        text: "GSTR-1 outward tax exceeds GSTR-3B payment for Q2 and Q4 of FY 2023-24. The officer treats the gap as tax short paid.",
      },
    ],
    risk: {
      score: 78,
      band: "High",
      factors: [
        { label: "Demand against turnover", detail: "₹84.2L on ₹96 Cr — 0.9%", points: "+16" },
        { label: "Section severity", detail: "s.73 — no fraud alleged", points: "+10" },
        { label: "Days to deadline", detail: "14 days remaining", points: "+12" },
        { label: "Stage", detail: "SCN issued, adjudication pending", points: "+10" },
        { label: "History", detail: "First s.73 proceeding for this GSTIN", points: "+8" },
      ],
    },
    draft: pendingDraft,
  },

  TN2024DRC01NPL: {
    id: "TN2024DRC01NPL",
    clientKey: "npl",
    clientName: "Nilgiri Pharma Limited",
    clientShort: "Nilgiri Pharma",
    form: "DRC-01",
    provision: "Section 74",
    replyForm: "DRC-06",
    windowDays: 30,
    playbook: "DRC-06 · SCN reply (s.74 challenge)",
    gstin: "33AABCN5567P1Z5",
    arn: "AD330726001987N",
    alertCode: "ADJDT_NOTCE_DTSCN",
    issued: "30 Jun 2026",
    served: "02 Jul 2026",
    due: "30 Jul 2026",
    daysLeft: 4,
    taxPeriod: "Apr 2023 – Mar 2024",
    stage: "draft",
    confidence: 0.95,
    demand: { tax: 16800000, interest: 3360000, penalty: 16800000 },
    docs: [
      {
        name: "DRC-01 Show Cause Notice.pdf",
        role: "main",
        docType: "Notice",
        pages: 7,
        facsimile: {
          kind: "notice",
          seal: ["GOVT OF", "TAMIL NADU", "CT DEPT"],
          formTitle: "Form GST DRC-01",
          caption: "Summary of Show Cause Notice · [See rule 142(1)(a)]",
          fields: [
            ["Reference", "TN2024DRC01NPL"],
            ["GSTIN", "33AABCN5567P1Z5"],
            ["Name", "NILGIRI PHARMA LIMITED"],
            ["Section", "Section 74"],
            ["Tax period", "April 2023 to March 2024"],
          ],
          paragraphs: [
            "Whereas on investigation it appears that ineligible input tax credit has been availed and utilised by wilful suppression of facts for the period stated above;",
            "Tax of ₹1,68,00,000 together with interest of ₹33,60,000 and penalty of ₹1,68,00,000 appears payable.",
            "You are required to show cause within thirty days of receipt of this notice.",
          ],
          table: { columns: ["Head", "Amount (₹)"], rows: [["Tax", "1,68,00,000"], ["Interest", "33,60,000"], ["Penalty", "1,68,00,000"]] },
          signature: ["Jt. Commissioner (ST)", "Chennai Division"],
        },
      },
      {
        name: "Investigation report.pdf",
        role: "supp",
        docType: "Evidence",
        pages: 9,
        facsimile: {
          kind: "evidence",
          caption: "Enclosed with DRC-01 · 9 pages",
          intro: "Comparison of ITC availed against supplier compliance for the period under examination.",
          columns: ["Particulars", "Amount (₹)"],
          rows: [
            ["ITC availed per GSTR-3B", "2,10,00,000"],
            ["ITC reflected in GSTR-2B", "1,93,20,000"],
            ["Difference alleged", "16,80,000"],
          ],
          note: "The report records that four suppliers have since filed GSTR-1 for the period, after the investigation was concluded.",
        },
      },
    ],
    fields: [
      { label: "GSTIN", value: "33AABCN5567P1Z5", confidence: 0.98, source: "Page 1 · header", check: "Checksum valid" },
      { label: "Legal name", value: "NILGIRI PHARMA LIMITED", confidence: 0.97, source: "Page 1 · header" },
      { label: "Notice form", value: "DRC-01", confidence: 0.99, source: "Page 1 · title", check: "Matches portal alert code" },
      { label: "Provision cited", value: "Section 74, CGST Act 2017", confidence: 0.96, source: "Page 1 · title", check: "Valid for this form" },
      { label: "Date of issue", value: "30/06/2026", confidence: 0.98, source: "Page 1 · footer" },
      { label: "Tax demanded", value: "₹16,80,000", confidence: 0.96, source: "Page 5 · demand table" },
      { label: "Interest", value: "₹33,60,000", confidence: 0.95, source: "Page 5 · demand table" },
      { label: "Penalty", value: "₹1,68,00,000 (100%)", confidence: 0.95, source: "Page 5 · demand table", check: "Consistent with s.74" },
      { label: "Tax period", value: "Apr 2023 – Mar 2024", confidence: 0.96, source: "Page 1 · body" },
      { label: "Reply period stated", value: "within 30 days of receipt", confidence: 0.94, source: "Page 6 · body" },
      { label: "Issuing authority", value: "Jt. Commissioner (ST), Chennai Division", confidence: 0.93, source: "Page 7 · signature" },
    ],
    issues: [
      {
        category: "Alleged ineligible ITC",
        amount: 1680000,
        text: "The officer alleges credit was availed against suppliers who had not filed GSTR-1 at the time of the investigation, invoking section 74 for wilful suppression.",
      },
    ],
    risk: {
      score: 74,
      band: "High",
      factors: [
        { label: "Demand against turnover", detail: "₹2.18 Cr on ₹268 Cr — 0.8%", points: "+14" },
        { label: "Section severity", detail: "s.74 — fraud alleged, 100% penalty", points: "+28" },
        { label: "Days to deadline", detail: "4 days remaining", points: "+22" },
        { label: "Stage", detail: "SCN issued, adjudication pending", points: "+6" },
        { label: "History", detail: "First s.74 proceeding for this GSTIN", points: "+4" },
      ],
    },
    draft: [
      { heading: "To", paragraphs: [{ text: "The Joint Commissioner of State Tax, Chennai Division, Tamil Nadu" }] },
      {
        heading: "Subject",
        paragraphs: [
          {
            text: "Reply to show cause notice bearing reference TN2024DRC01NPL dated 30 Jun 2026, issued under section 74 of the CGST Act 2017 for the period FY 2023-24 — Nilgiri Pharma Limited, GSTIN 33AABCN5567P1Z5.",
          },
        ],
      },
      {
        heading: "1 · Background",
        paragraphs: [
          {
            text: "A show cause notice in Form DRC-01 was served on 02 July 2026 alleging that input tax credit of ₹16,80,000 was availed against four suppliers who had not, at the time of investigation, filed GSTR-1 for the relevant period.",
          },
        ],
      },
      {
        heading: "2 · Grounds of reply",
        paragraphs: [
          {
            text: "2.1 All four suppliers have since filed their GSTR-1 returns for the period, and the credit now reflects correctly in GSTR-2B. The investigation report itself records this filing, which post-dates the alleged discrepancy.",
          },
          {
            text: "2.2 Wilful suppression under section 74 cannot be sustained where the credit availed is traceable to genuine invoices from registered suppliers, later confirmed by their own returns. The proper recourse, if any, was under section 73.",
          },
          {
            text: "2.3 CA TO CONFIRM: whether the four suppliers' delayed GSTR-1 filings have been formally placed on record with the department along with acknowledgement numbers.",
            gap: true,
          },
        ],
      },
      {
        heading: "3 · Prayer",
        paragraphs: [
          {
            text: "It is respectfully prayed that the proceedings under section 74 be dropped in view of the subsequent supplier compliance, and that the credit of ₹16,80,000 be allowed in full.",
          },
        ],
      },
      {
        heading: "Enclosures",
        paragraphs: [{ text: "Annexure A — supplier-wise GSTR-2B reflection as on date. Annexure B — supplier filing acknowledgements." }],
      },
    ],
  },

  TS2023DRC01DSW: {
    id: "TS2023DRC01DSW",
    clientKey: "dsw",
    clientName: "Deccan Steel Works Limited",
    clientShort: "Deccan Steel",
    form: "DRC-01",
    provision: "Section 74",
    replyForm: "DRC-06",
    windowDays: 30,
    playbook: "DRC-06 · SCN reply (s.74 challenge)",
    gstin: "36AAECD3321S1Z8",
    arn: "AD360726003312D",
    alertCode: "ADJDT_NOTCE_DTSCN",
    issued: "12 Jul 2026",
    served: "14 Jul 2026",
    due: "01 Aug 2026",
    daysLeft: 6,
    taxPeriod: "Apr 2022 – Mar 2023",
    stage: "review",
    confidence: 0.6,
    demand: { tax: 41200000, interest: 8240000, penalty: 41200000 },
    docs: [
      {
        name: "DRC-01 Show Cause Notice.pdf",
        role: "main",
        docType: "Notice",
        pages: 8,
        facsimile: {
          kind: "notice",
          seal: ["GOVT OF", "TELANGANA", "CT DEPT"],
          formTitle: "Form GST DRC-01",
          caption: "Summary of Show Cause Notice · [See rule 142(1)(a)]",
          fields: [
            ["Reference", "TS2023DRC01DSW"],
            ["GSTIN", "36AAECD3321S1Z8"],
            ["Name", "DECCAN STEEL WORKS LIMITED"],
            ["Section", "Section 74"],
            ["Tax period", "April 2022 to March 2023"],
          ],
          paragraphs: [
            "Whereas on scrutiny of e-way bills and returns filed, it appears that outward supplies of finished steel have been suppressed by wilful misstatement for the period stated above;",
            "Tax of ₹4,12,00,000 together with interest of ₹82,40,000 and penalty of ₹4,12,00,000 appears payable.",
            "You are required to show cause within thirty days of receipt of this notice.",
          ],
          table: { columns: ["Head", "Amount (₹)"], rows: [["Tax", "4,12,00,000"], ["Interest", "82,40,000"], ["Penalty", "4,12,00,000"]] },
          signature: ["Jt. Commissioner (ST)", "Hyderabad Division"],
        },
      },
      {
        name: "E-way bill reconciliation.pdf",
        role: "supp",
        docType: "Annexure",
        pages: 6,
        facsimile: {
          kind: "annexure",
          caption: "E-way bills without a corresponding GSTR-1 entry — FY 2022-23",
          columns: ["E-way bill", "Consignee GSTIN", "Month", "Amount (₹)"],
          rows: [
            ["EWB2211004821", "36AABCX1122R1Z9", "Nov 2022", "1,84,00,000"],
            ["EWB2301009943", "29AABCY3344S1Z1", "Jan 2023", "1,26,00,000"],
            ["EWB2302015567", "36AABCX1122R1Z9", "Feb 2023", "1,02,00,000"],
          ],
          note: "Consignee acknowledges these were sale-on-approval movements, invoiced only on confirmation in the following year — reversed if unsold.",
        },
      },
    ],
    fields: [
      { label: "GSTIN", value: "36AAECD3321S1Z8", confidence: 0.98, source: "Page 1 · header", check: "Checksum valid" },
      { label: "Legal name", value: "DECCAN STEEL WORKS LIMITED", confidence: 0.96, source: "Page 1 · header" },
      { label: "Notice form", value: "DRC-01", confidence: 0.99, source: "Page 1 · title", check: "Matches portal alert code" },
      { label: "Provision cited", value: "Section 74, CGST Act 2017", confidence: 0.97, source: "Page 1 · title", check: "Valid for this form" },
      { label: "Date of issue", value: "12/07/2026", confidence: 0.97, source: "Page 1 · footer" },
      { label: "Tax demanded", value: "₹4,12,00,000", confidence: 0.95, source: "Page 6 · demand table" },
      {
        label: "Interest",
        value: "₹82,40,000",
        confidence: 0.62,
        source: "Page 6 · demand table",
        needsFix: true,
        note: "Figure printed faintly on the scan — recompute against the tax figure and rate cited on page 5 before relying on this.",
      },
      { label: "Penalty", value: "₹4,12,00,000 (100%)", confidence: 0.94, source: "Page 6 · demand table", check: "Consistent with s.74" },
      { label: "Tax period", value: "Apr 2022 – Mar 2023", confidence: 0.95, source: "Page 1 · body" },
      { label: "Reply period stated", value: "within 30 days of receipt", confidence: 0.93, source: "Page 7 · body" },
      { label: "Issuing authority", value: "Jt. Commissioner (ST), Hyderabad Division", confidence: 0.92, source: "Page 8 · signature" },
    ],
    issues: [
      {
        category: "Alleged sale suppression",
        amount: 4120000,
        text: "The officer treats three e-way bills without a matching GSTR-1 entry as suppressed sales, invoking section 74 for wilful misstatement.",
      },
    ],
    risk: {
      score: 82,
      band: "Critical",
      factors: [
        { label: "Demand against turnover", detail: "₹9.65 Cr on ₹520 Cr — 1.9%", points: "+22" },
        { label: "Section severity", detail: "s.74 — fraud alleged, 100% penalty", points: "+28" },
        { label: "Days to deadline", detail: "6 days remaining", points: "+20" },
        { label: "Stage", detail: "SCN issued, adjudication pending", points: "+8" },
        { label: "History", detail: "First s.74 proceeding for this GSTIN", points: "+4" },
      ],
    },
    draft: pendingDraft,
  },

  TN2024DRC01VTX: {
    id: "TN2024DRC01VTX",
    clientKey: "vtx",
    clientName: "Vasavi Textile Mills Limited",
    clientShort: "Vasavi Textile",
    form: "DRC-01",
    provision: "Section 73",
    replyForm: "DRC-06",
    windowDays: 30,
    playbook: "DRC-06 · SCN reply (s.73 short payment)",
    gstin: "33AABCV8843T1Z4",
    arn: "AD330726004456V",
    alertCode: "ADJDT_NOTCE_DTSCN",
    issued: "15 Jul 2026",
    served: "17 Jul 2026",
    due: "05 Aug 2026",
    daysLeft: 10,
    taxPeriod: "Apr 2023 – Mar 2024",
    stage: "draft",
    confidence: 0.95,
    demand: { tax: 9600000, interest: 1440000, penalty: 960000 },
    docs: [
      {
        name: "DRC-01 Show Cause Notice.pdf",
        role: "main",
        docType: "Notice",
        pages: 5,
        facsimile: {
          kind: "notice",
          seal: ["GOVT OF", "TAMIL NADU", "CT DEPT"],
          formTitle: "Form GST DRC-01",
          caption: "Summary of Show Cause Notice · [See rule 142(1)(a)]",
          fields: [
            ["Reference", "TN2024DRC01VTX"],
            ["GSTIN", "33AABCV8843T1Z4"],
            ["Name", "VASAVI TEXTILE MILLS LIMITED"],
            ["Section", "Section 73"],
            ["Tax period", "April 2023 to March 2024"],
          ],
          paragraphs: [
            "Whereas on scrutiny of the returns furnished, tax on job-work charges recovered appears to have been short paid for the period stated above;",
            "Tax of ₹96,00,000 together with interest of ₹14,40,000 and penalty of ₹9,60,000 appears payable.",
            "You are required to show cause within thirty days of receipt of this notice.",
          ],
          table: { columns: ["Head", "Amount (₹)"], rows: [["Tax", "96,00,000"], ["Interest", "14,40,000"], ["Penalty", "9,60,000"]] },
          signature: ["Asst. Commissioner (ST)", "Tiruppur Division"],
        },
      },
      {
        name: "Job-work reconciliation.pdf",
        role: "supp",
        docType: "Annexure",
        pages: 4,
        facsimile: {
          kind: "annexure",
          caption: "Job-work charges recovered against tax paid — FY 2023-24",
          columns: ["Principal GSTIN", "Job order", "Period", "Amount (₹)"],
          rows: [
            ["33AABCP7712M1Z3", "JW/23-24/441", "Q3 FY24", "58,00,000"],
            ["33AABCQ4498N1Z5", "JW/23-24/512", "Q4 FY24", "38,00,000"],
          ],
          note: "Job-work invoices raised under the principal's GSTIN — tax already discharged by the principal on the composite supply, per the reverse-charge arrangement in place.",
        },
      },
    ],
    fields: [
      { label: "GSTIN", value: "33AABCV8843T1Z4", confidence: 0.98, source: "Page 1 · header", check: "Checksum valid" },
      { label: "Legal name", value: "VASAVI TEXTILE MILLS LIMITED", confidence: 0.97, source: "Page 1 · header" },
      { label: "Notice form", value: "DRC-01", confidence: 0.99, source: "Page 1 · title", check: "Matches portal alert code" },
      { label: "Provision cited", value: "Section 73, CGST Act 2017", confidence: 0.96, source: "Page 1 · title", check: "Valid for this form" },
      { label: "Date of issue", value: "15/07/2026", confidence: 0.97, source: "Page 1 · footer" },
      { label: "Tax demanded", value: "₹96,00,000", confidence: 0.96, source: "Page 3 · demand table" },
      { label: "Interest", value: "₹14,40,000", confidence: 0.95, source: "Page 3 · demand table" },
      { label: "Penalty", value: "₹9,60,000 (10%)", confidence: 0.94, source: "Page 3 · demand table", check: "Consistent with s.73" },
      { label: "Tax period", value: "Apr 2023 – Mar 2024", confidence: 0.95, source: "Page 1 · body" },
      { label: "Reply period stated", value: "within 30 days of receipt", confidence: 0.93, source: "Page 4 · body" },
      { label: "Issuing authority", value: "Asst. Commissioner (ST), Tiruppur Division", confidence: 0.91, source: "Page 5 · signature" },
    ],
    issues: [
      {
        category: "Job-work tax treatment",
        amount: 960000,
        text: "The officer treats job-work charges recovered from two principals as taxable supplies on which tax was allegedly short paid, without accounting for the reverse-charge arrangement already in place.",
      },
    ],
    risk: {
      score: 58,
      band: "Medium",
      factors: [
        { label: "Demand against turnover", detail: "₹1.2 Cr on ₹184 Cr — 0.7%", points: "+12" },
        { label: "Section severity", detail: "s.73 — no fraud alleged", points: "+8" },
        { label: "Days to deadline", detail: "10 days remaining", points: "+10" },
        { label: "Stage", detail: "SCN issued, adjudication pending", points: "+10" },
        { label: "History", detail: "First s.73 proceeding for this GSTIN", points: "+6" },
      ],
    },
    draft: [
      { heading: "To", paragraphs: [{ text: "The Assistant Commissioner of State Tax, Tiruppur Division, Tamil Nadu" }] },
      {
        heading: "Subject",
        paragraphs: [
          {
            text: "Reply to show cause notice bearing reference TN2024DRC01VTX dated 15 Jul 2026, issued under section 73 of the CGST Act 2017 for the period FY 2023-24 — Vasavi Textile Mills Limited, GSTIN 33AABCV8843T1Z4.",
          },
        ],
      },
      {
        heading: "1 · Background",
        paragraphs: [
          {
            text: "A show cause notice in Form DRC-01 was served on 17 July 2026 alleging short payment of tax of ₹96,00,000 on job-work charges recovered from two principal manufacturers during FY 2023-24.",
          },
        ],
      },
      {
        heading: "2 · Grounds of reply",
        paragraphs: [
          {
            text: "2.1 The job-work supplies in question were rendered under a documented reverse-charge arrangement, under which the principal discharges tax on the composite supply. The two job orders cited in the notice are enclosed as Annexure A along with the principals' GSTR-3B extracts showing the tax discharged.",
          },
          {
            text: "2.2 No short payment arises where the recipient, not the job-worker, is the person liable to pay tax on the supply under the arrangement in force.",
          },
          {
            text: "2.3 CA TO CONFIRM: whether a written job-work agreement evidencing the reverse-charge arrangement is on file for both principals, for enclosure with the reply.",
            gap: true,
          },
        ],
      },
      {
        heading: "3 · Prayer",
        paragraphs: [
          {
            text: "It is respectfully prayed that the proceedings be dropped in view of the reverse-charge arrangement already in force and evidenced herein.",
          },
        ],
      },
      {
        heading: "Enclosures",
        paragraphs: [{ text: "Annexure A — job-work reconciliation. Annexure B — principals' GSTR-3B extracts." }],
      },
    ],
  },

  MP2024ASMT10GAC: {
    id: "MP2024ASMT10GAC",
    clientKey: "gac",
    clientName: "Godavari Auto Components Limited",
    clientShort: "Godavari Auto",
    form: "ASMT-10",
    provision: "Section 61",
    replyForm: "ASMT-11",
    windowDays: 30,
    playbook: "ASMT-11 · scrutiny reply (turnover mismatch)",
    gstin: "23AABCG2210R1Z6",
    arn: "AD230726005567G",
    alertCode: "ADJSR_NOTCE_SRSCN",
    issued: "21 Jul 2026",
    served: "23 Jul 2026",
    due: "20 Aug 2026",
    daysLeft: 25,
    taxPeriod: "Apr 2024 – Mar 2025",
    stage: "review",
    confidence: 0.63,
    demand: { tax: 6720000, interest: 847000, penalty: 672000 },
    docs: [
      {
        name: "ASMT-10 Notice.pdf",
        role: "main",
        docType: "Notice",
        pages: 3,
        facsimile: {
          kind: "notice",
          seal: ["GOVT OF", "MADHYA PRADESH", "CT DEPT"],
          formTitle: "Form GST ASMT-10",
          caption: "Notice for intimating discrepancies in the return · [See rule 99(1)]",
          fields: [
            ["Reference", "MP2024ASMT10GAC"],
            ["GSTIN", "23AABCG2210R1Z6"],
            ["Name", "GODAVARI AUTO COMPONENTS LIMITED"],
            ["Tax period", "April 2024 to March 2025"],
            ["Date", "21-07-2026"],
          ],
          paragraphs: [
            "Sir/Madam,",
            "The return furnished by you for the tax period referred to above has been examined and the following discrepancies are noticed:",
            "1. Outward turnover declared in GSTR-9 exceeds the turnover per GSTR-3B by ₹67,20,000, particulars of which are annexed.",
            "You are hereby directed to explain the reasons for the aforesaid discrepancies within thirty days of receipt of this notice.",
          ],
          signature: ["Asst. Commissioner (ST)", "Indore Division"],
        },
      },
      {
        name: "Annexure A — turnover comparison.pdf",
        role: "supp",
        docType: "Annexure",
        pages: 2,
        facsimile: {
          kind: "annexure",
          caption: "Particulars of discrepancy — ASMT-10 dated 21 Jul 2026",
          columns: ["Head", "Per GSTR-9", "Per GSTR-3B", "Difference (₹)"],
          rows: [
            ["Outward taxable turnover", "8,42,00,000", "7,74,80,000", "67,20,000"],
          ],
          note: "The difference traces to a year-end sales return credit note not reflected in GSTR-3B for March 2025.",
        },
      },
    ],
    fields: [
      { label: "GSTIN", value: "23AABCG2210R1Z6", confidence: 0.98, source: "Page 1 · header", check: "Checksum valid" },
      { label: "Legal name", value: "GODAVARI AUTO COMPONENTS LIMITED", confidence: 0.96, source: "Page 1 · header" },
      { label: "Notice form", value: "ASMT-10", confidence: 0.99, source: "Page 1 · title", check: "Matches portal alert code" },
      { label: "Provision cited", value: "Section 61, CGST Act 2017", confidence: 0.97, source: "Page 1 · title", check: "Valid for this form" },
      { label: "Date of issue", value: "21/07/2026", confidence: 0.97, source: "Page 1 · footer" },
      {
        label: "Turnover difference",
        value: "₹67,20,000",
        confidence: 0.66,
        source: "Page 2 · annexure",
        needsFix: true,
        note: "Annexure figure is faint on the scan — recompute from the GSTR-9 and GSTR-3B totals before relying on this for the reply.",
      },
      { label: "Tax period", value: "Apr 2024 – Mar 2025", confidence: 0.95, source: "Page 1 · body" },
      { label: "Reply period stated", value: "within 30 days of receipt", confidence: 0.93, source: "Page 2 · body", check: "Matches registry default" },
      { label: "Issuing authority", value: "Asst. Commissioner (ST), Indore Division", confidence: 0.9, source: "Page 3 · signature" },
      { label: "Personal hearing", value: "Offered on request", confidence: 0.87, source: "Page 3 · body" },
    ],
    issues: [
      {
        category: "Turnover mismatch",
        amount: 6720000,
        text: "Outward turnover declared in the annual return GSTR-9 exceeds the turnover reported across GSTR-3B for the period. The officer treats the gap as under-reported outward supply.",
      },
    ],
    risk: {
      score: 52,
      band: "Medium",
      factors: [
        { label: "Demand against turnover", detail: "₹67.2L on ₹84.2 Cr — 0.8%", points: "+10" },
        { label: "Section severity", detail: "s.61 scrutiny, pre-demand", points: "+10" },
        { label: "Days to deadline", detail: "25 days remaining", points: "+8" },
        { label: "Stage", detail: "Notice stage, not adjudicated", points: "+8" },
        { label: "History", detail: "First scrutiny notice for this GSTIN", points: "+16" },
      ],
    },
    draft: pendingDraft,
  },
};
