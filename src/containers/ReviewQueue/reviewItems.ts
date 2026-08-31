export type ReviewFlag = {
  label: string;
  detail: string;
};

export type ReviewItem = {
  id: string;
  client: string;
  type: string;
  section: string;
  gstin: string;
  demand: number;
  due: string;
  confidence: number;
  urgent?: boolean;
  flags: ReviewFlag[];
  why: string;
};

export const reviewItems: ReviewItem[] = [
  {
    id: "MH2024ASMT001",
    client: "Mahindra Agri",
    type: "ASMT-10",
    section: "Section 61",
    gstin: "27AABCM4321K1Z5",
    demand: 2480000,
    due: "13 Aug 2026",
    confidence: 0.55,
    urgent: true,
    flags: [
      {
        label: "Tax demanded",
        detail: "Portal ₹24.8L vs scan ₹28.4L — digit transposition",
      },
      {
        label: "GSTIN",
        detail: "Character 8 unreadable, checksum suggests “M”",
      },
    ],
    why: "Two critical fields disagree between the portal record and the scanned annexure.",
  },
  {
    id: "GJ2023DRC001TCL",
    client: "Tata Chemicals",
    type: "DRC-01",
    section: "Section 73",
    gstin: "24AATCT6825E1ZM",
    demand: 8940000,
    due: "02 Aug 2026",
    confidence: 0.41,
    urgent: true,
    flags: [
      { label: "Date of issue", detail: "Poor scan — extracted from F.No. sequence" },
      { label: "Legal name", detail: "Partial read" },
      { label: "Annexure table", detail: "4 of 11 rows unreadable" },
    ],
    why: "Scan quality is poor. Several fields could not be read with confidence.",
  },
  {
    id: "KA2024MOV07",
    client: "Mahindra Agri",
    type: "MOV-07",
    section: "Section 129",
    gstin: "29AABCM4321K1Z9",
    demand: 186000,
    due: "29 Jul 2026",
    confidence: 0.68,
    urgent: true,
    flags: [
      {
        label: "Reply window",
        detail:
          "Notice states 7 days; registry default differs — notice governs",
      },
    ],
    why: "Seven-day statutory window. Confirm the stated period before drafting.",
  },
  {
    id: "TN2024RFD08",
    client: "Mahindra Agri",
    type: "RFD-08",
    section: "Section 54",
    gstin: "33AABCM4321K1Z1",
    demand: 640000,
    due: "18 Aug 2026",
    confidence: 0.72,
    flags: [
      { label: "Refund period", detail: "Two periods cited in the notice body" },
    ],
    why: "Ambiguous period reference needs a human decision.",
  },
];

// below 0.6 confidence reads red, at or above reads gold — same threshold
// drives both the confidence number and the flag chips
export function confidenceTone(confidence: number) {
  return confidence < 0.6 ? "text-red" : "text-gold";
}

export function flagTone(confidence: number) {
  return confidence < 0.6
    ? "border-red/20 bg-red/10 text-red"
    : "border-gold/25 bg-gold/12 text-gold";
}
