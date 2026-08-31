import type { Consultant } from "@/components/ui/ConsultantCard";

export type Risk = "critical" | "high" | "medium" | "low";
export type ClientKey = "masl" | "tcl" | "kae" | "npl" | "dsw" | "vtx" | "gac";

export type Notice = {
  id: string;
  gstin: string;
  section: string;
  type: string;
  label: string;
  state: string;
  city: string;
  fy: string;
  amount: number;
  filed: string;
  consultant: Consultant;
  risk: Risk;
  status: string;
  // negative = overdue by this many days, 0+ = days remaining until due
  dueInDays: number;
};

export type StateLocation = {
  name: string;
  code: string;
  city: string;
  gstin: string;
  count: number;
  demand: number;
  risk: Risk;
  tone: string;
  consultant: Consultant;
};

export const consultants: Record<string, Consultant> = {
  RN: {
    initials: "RN",
    name: "CA Rakesh Nair",
    title: "Senior GST Consultant",
    firm: "Nair & Associates, Pune",
    specialty: "ITC Disputes & Assessment",
    phone: "+91 98220 45671",
    email: "rakesh.nair@nairassoc.in",
    color: "bg-accent",
  },
  PS: {
    initials: "PS",
    name: "Adv. Preethi Subramaniam",
    title: "Senior GST Advocate",
    firm: "Subramaniam Law Partners, Chennai",
    specialty: "SGST Appeals & Hearings",
    phone: "+91 94440 87432",
    email: "preethi@slp-law.in",
    color: "bg-teal",
  },
  AM: {
    initials: "AM",
    name: "Adv. Avinash Mehta",
    title: "Sr. Counsel — GST Fraud",
    firm: "Mehta & Mehta Advocates, Ahmedabad",
    specialty: "Section 74 SCN & Criminal Tax Matters",
    phone: "+91 99090 33211",
    email: "avinash.mehta@mmlegal.in",
    color: "bg-red",
  },
  VK: {
    initials: "VK",
    name: "CA Vijay Krishnaswamy",
    title: "GST Audit Specialist",
    firm: "VK & Co., Bengaluru",
    specialty: "Detained Goods & Recovery",
    phone: "+91 80001 55432",
    email: "vijay@vkco.in",
    color: "bg-purple",
  },
  MS: {
    initials: "MS",
    name: "Adv. Meera Sharma",
    title: "Tax Advocate",
    firm: "Sharma Tax Law, Jodhpur",
    specialty: "ASMT & Annual Return Disputes",
    phone: "+91 94140 22341",
    email: "meera.sharma@stlegal.in",
    color: "bg-purple",
  },
  PK: {
    initials: "PK",
    name: "Adv. Priya Kapoor",
    title: "Sr. Counsel — Customs & GST",
    firm: "Kapoor Legal, Mumbai",
    specialty: "Export Refunds & Duty Disputes",
    phone: "+91 98199 34512",
    email: "priya.kapoor@kapoorlegal.in",
    color: "bg-gold",
  },
  SJ: {
    initials: "SJ",
    name: "CA Sandeep Joshi",
    title: "GST Litigation Partner",
    firm: "Joshi & Partners, Jamnagar",
    specialty: "Adjudication & Refund Appeals",
    phone: "+91 97270 88321",
    email: "sandeep@joshipartners.in",
    color: "bg-green",
  },
};

// the curated, priority notices for Mahindra Agri — filled out to each
// state's tile count by fillerNotice() below
export const maslNotices: Notice[] = [
  {
    id: "MH2021DRC-01A013",
    gstin: "27AABCM4321K1Z5",
    section: "Rule 142(1A)",
    type: "DRC-01A",
    label: "Pre-SCN Intimation",
    state: "Maharashtra",
    city: "Pune (HQ)",
    fy: "2021-22",
    amount: 4003329,
    filed: "18 Jan 2024",
    consultant: consultants.RN,
    risk: "critical",
    status: "Active",
    dueInDays: -441,
  },
  {
    id: "WB2024RFD-08062",
    gstin: "19AABCM4321K1Z4",
    section: "Section 54",
    type: "RFD-08",
    label: "Refund Rejection SCN",
    state: "West Bengal",
    city: "Kolkata",
    fy: "2024-25",
    amount: 2089345,
    filed: "02 Apr 2024",
    consultant: consultants.PS,
    risk: "high",
    status: "Under Review",
    dueInDays: -440,
  },
  {
    id: "MH2024REG-17011",
    gstin: "27AABCM4321K1Z5",
    section: "Section 29",
    type: "REG-17",
    label: "Registration Cancellation SCN",
    state: "Maharashtra",
    city: "Pune (HQ)",
    fy: "2024-25",
    amount: 2391498,
    filed: "27 Apr 2024",
    consultant: consultants.RN,
    risk: "high",
    status: "Resolved",
    dueInDays: -395,
  },
  {
    id: "KA2021MOV-07031",
    gstin: "29AABCM4321K1Z9",
    section: "Section 129",
    type: "MOV-07",
    label: "Detention Notice",
    state: "Karnataka",
    city: "Bengaluru",
    fy: "2021-22",
    amount: 2368957,
    filed: "29 Apr 2024",
    consultant: consultants.VK,
    risk: "high",
    status: "Active",
    dueInDays: -393,
  },
  {
    id: "MH2024DRC-01016",
    gstin: "27AABCM4321K1Z5",
    section: "Section 73",
    type: "DRC-01",
    label: "Show Cause Notice",
    state: "Maharashtra",
    city: "Pune (HQ)",
    fy: "2024-25",
    amount: 3774261,
    filed: "01 May 2024",
    consultant: consultants.RN,
    risk: "high",
    status: "Resolved",
    dueInDays: -391,
  },
  {
    id: "TN2021ADT-01026",
    gstin: "33AABCM4321K1Z1",
    section: "Section 65",
    type: "ADT-01",
    label: "Audit Notice",
    state: "Tamil Nadu",
    city: "Chennai",
    fy: "2021-22",
    amount: 3140279,
    filed: "02 May 2024",
    consultant: consultants.PS,
    risk: "critical",
    status: "Hearing Scheduled",
    dueInDays: -390,
  },
  {
    id: "GJ2023REG-17053",
    gstin: "24AABCM4321K1Z3",
    section: "Section 29",
    type: "REG-17",
    label: "Registration Cancellation SCN",
    state: "Gujarat",
    city: "Ahmedabad",
    fy: "2023-24",
    amount: 1924639,
    filed: "02 May 2024",
    consultant: consultants.AM,
    risk: "high",
    status: "Active",
    dueInDays: -390,
  },
  {
    id: "GJ2022GSTR-3A039",
    gstin: "24AABCM4321K1Z3",
    section: "Section 46",
    type: "GSTR-3A",
    label: "Return Defaulter Notice",
    state: "Gujarat",
    city: "Ahmedabad",
    fy: "2022-23",
    amount: 2107915,
    filed: "09 May 2024",
    consultant: consultants.AM,
    risk: "critical",
    status: "Active",
    dueInDays: -383,
  },
  {
    id: "WB2022GSTR-3A066",
    gstin: "19AABCM4321K1Z4",
    section: "Section 46",
    type: "GSTR-3A",
    label: "Return Defaulter Notice",
    state: "West Bengal",
    city: "Kolkata",
    fy: "2022-23",
    amount: 3241831,
    filed: "09 May 2024",
    consultant: consultants.PS,
    risk: "high",
    status: "Active",
    dueInDays: -383,
  },
  {
    id: "TN2024REG-17027",
    gstin: "33AABCM4321K1Z1",
    section: "Section 29",
    type: "REG-17",
    label: "Registration Cancellation SCN",
    state: "Tamil Nadu",
    city: "Chennai",
    fy: "2024-25",
    amount: 2915706,
    filed: "04 Jun 2024",
    consultant: consultants.PS,
    risk: "critical",
    status: "Escalated",
    dueInDays: -357,
  },
  {
    id: "WB2021DRC-07068",
    gstin: "19AABCM4321K1Z4",
    section: "Adjudication order",
    type: "DRC-07",
    label: "Summary of Order",
    state: "West Bengal",
    city: "Kolkata",
    fy: "2021-22",
    amount: 3025123,
    filed: "05 Jun 2024",
    consultant: consultants.PS,
    risk: "high",
    status: "Resolved",
    dueInDays: -356,
  },
  {
    id: "MH2021ADT-01018",
    gstin: "27AABCM4321K1Z5",
    section: "Section 65",
    type: "ADT-01",
    label: "Audit Notice",
    state: "Maharashtra",
    city: "Pune (HQ)",
    fy: "2021-22",
    amount: 3044730,
    filed: "08 Jun 2024",
    consultant: consultants.RN,
    risk: "critical",
    status: "Escalated",
    dueInDays: -353,
  },
];

// three buckets only — anything still in flight reads as pending
export function statusTone(status: string) {
  if (status === "Resolved") return "bg-green/10 text-green";
  if (status === "Escalated") return "bg-red/10 text-red";
  return "bg-gold/10 text-gold";
}

export const rupees = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

export const maslLocations: StateLocation[] = [
  { name: "Maharashtra", code: "MH", city: "Pune (HQ)", gstin: "27AABCM4321K1Z5", count: 18, demand: 58240000, risk: "critical", tone: "text-red", consultant: consultants.RN },
  { name: "Tamil Nadu", code: "TN", city: "Chennai", gstin: "33AABCM4321K1Z1", count: 12, demand: 32180000, risk: "high", tone: "text-gold", consultant: consultants.PS },
  { name: "Karnataka", code: "KA", city: "Bengaluru", gstin: "29AABCM4321K1Z9", count: 8, demand: 19500000, risk: "high", tone: "text-gold", consultant: consultants.VK },
  { name: "Gujarat", code: "GJ", city: "Ahmedabad", gstin: "24AABCM4321K1Z3", count: 15, demand: 45900000, risk: "critical", tone: "text-red", consultant: consultants.AM },
  { name: "Delhi", code: "DL", city: "New Delhi", gstin: "07AABCM4321K1Z7", count: 6, demand: 12400000, risk: "medium", tone: "text-accent", consultant: consultants.RN },
  { name: "West Bengal", code: "WB", city: "Kolkata", gstin: "19AABCM4321K1Z4", count: 9, demand: 22100000, risk: "high", tone: "text-gold", consultant: consultants.PS },
  { name: "Andhra Pradesh", code: "AP", city: "Vijayawada", gstin: "37AABCM4321K1Z6", count: 4, demand: 8700000, risk: "medium", tone: "text-accent", consultant: consultants.PS },
  { name: "Telangana", code: "TS", city: "Hyderabad", gstin: "36AABCM4321K1Z8", count: 7, demand: 17300000, risk: "medium", tone: "text-gold", consultant: consultants.VK },
  { name: "Rajasthan", code: "RJ", city: "Jaipur", gstin: "08AABCM4321K1Z2", count: 3, demand: 5800000, risk: "low", tone: "text-green", consultant: consultants.MS },
  { name: "Uttar Pradesh", code: "UP", city: "Lucknow", gstin: "09AABCM4321K1Z0", count: 5, demand: 11200000, risk: "medium", tone: "text-accent", consultant: consultants.RN },
];

// Tata Chemicals' jurisdictions — mirrors the shape of maslLocations so the
// same fillerNotice()/buildAllNotices() logic below can build out its full
// notice book too, rather than needing a second code path per client
export const tclLocations: StateLocation[] = [
  { name: "Maharashtra", code: "MH", city: "Mumbai (HQ)", gstin: "27AATCT6825E1ZK", count: 16, demand: 72340000, risk: "critical", tone: "text-red", consultant: consultants.PK },
  { name: "Gujarat", code: "GJ", city: "Mithapur", gstin: "24AATCT6825E1ZM", count: 14, demand: 64120000, risk: "critical", tone: "text-red", consultant: consultants.SJ },
  { name: "Rajasthan", code: "RJ", city: "Jodhpur", gstin: "08AATCT6825E1ZP", count: 10, demand: 28900000, risk: "high", tone: "text-gold", consultant: consultants.MS },
  { name: "Uttar Pradesh", code: "UP", city: "Babrala", gstin: "09AATCT6825E1ZQ", count: 9, demand: 23400000, risk: "high", tone: "text-gold", consultant: consultants.RN },
  { name: "Karnataka", code: "KA", city: "Bengaluru", gstin: "29AATCT6825E1ZR", count: 6, demand: 14100000, risk: "medium", tone: "text-accent", consultant: consultants.VK },
  { name: "Telangana", code: "TS", city: "Hyderabad", gstin: "36AATCT6825E1ZS", count: 5, demand: 10800000, risk: "medium", tone: "text-accent", consultant: consultants.VK },
  { name: "Odisha", code: "OD", city: "Bhubaneswar", gstin: "21AATCT6825E1ZT", count: 4, demand: 8200000, risk: "medium", tone: "text-accent", consultant: consultants.PS },
  { name: "Punjab", code: "PB", city: "Ludhiana", gstin: "03AATCT6825E1ZU", count: 3, demand: 5600000, risk: "low", tone: "text-green", consultant: consultants.RN },
];

// the curated, priority notices for Tata Chemicals — same idea as
// maslNotices, just a shorter hand-picked list
export const tclNotices: Notice[] = [
  {
    id: "MH2024DRC01TCL",
    gstin: "27AATCT6825E1ZK",
    section: "Section 73",
    type: "DRC-01",
    label: "Show Cause Notice",
    state: "Maharashtra",
    city: "Mumbai (HQ)",
    fy: "2023-24",
    amount: 12400000,
    filed: "22 Jun 2024",
    consultant: consultants.PK,
    risk: "critical",
    status: "Hearing Scheduled",
    dueInDays: 4,
  },
  {
    id: "GJ2023DRC001TCL",
    gstin: "24AATCT6825E1ZM",
    section: "Section 73",
    type: "DRC-01",
    label: "Show Cause Notice",
    state: "Gujarat",
    city: "Mithapur",
    fy: "2022-23",
    amount: 19800000,
    filed: "14 May 2024",
    consultant: consultants.SJ,
    risk: "critical",
    status: "Escalated",
    dueInDays: -8,
  },
  {
    id: "RJ2024ASMT001T",
    gstin: "08AATCT6825E1ZP",
    section: "Section 61",
    type: "ASMT-10",
    label: "Scrutiny Notice",
    state: "Rajasthan",
    city: "Jodhpur",
    fy: "2024-25",
    amount: 3560000,
    filed: "09 Jun 2024",
    consultant: consultants.MS,
    risk: "high",
    status: "Active",
    dueInDays: 2,
  },
];

// ── five more client books, added alongside Mahindra Agri and Tata Chemicals
// so the practice roster reflects a multi-client caseload. Same shape as the
// two above in every respect: a locations array (read by State Coverage,
// Client Management's registration rows, GSTIN Connections) plus a short
// curated notices list, topped up per state by fillerNotice() below.

export const kaeLocations: StateLocation[] = [
  { name: "Maharashtra", code: "MH", city: "Navi Mumbai (HQ)", gstin: "27AABCK7789F1Z2", count: 10, demand: 24500000, risk: "high", tone: "text-gold", consultant: consultants.RN },
  { name: "Gujarat", code: "GJ", city: "Surat", gstin: "24AABCK7789F1Z4", count: 7, demand: 15600000, risk: "critical", tone: "text-red", consultant: consultants.AM },
  { name: "Karnataka", code: "KA", city: "Mangaluru", gstin: "29AABCK7789F1Z6", count: 5, demand: 9800000, risk: "medium", tone: "text-accent", consultant: consultants.VK },
  { name: "Kerala", code: "KL", city: "Kochi", gstin: "32AABCK7789F1Z8", count: 4, demand: 7200000, risk: "medium", tone: "text-accent", consultant: consultants.PS },
  { name: "Punjab", code: "PB", city: "Amritsar", gstin: "03AABCK7789F1Z1", count: 3, demand: 4100000, risk: "low", tone: "text-green", consultant: consultants.MS },
];

export const kaeNotices: Notice[] = [
  {
    id: "MH2024DRC01KAE",
    gstin: "27AABCK7789F1Z2",
    section: "Section 73",
    type: "DRC-01",
    label: "Show Cause Notice",
    state: "Maharashtra",
    city: "Navi Mumbai (HQ)",
    fy: "2023-24",
    amount: 8420000,
    filed: "11 May 2024",
    consultant: consultants.RN,
    risk: "high",
    status: "Active",
    dueInDays: -12,
  },
  {
    id: "GJ2023REG-17KAE",
    gstin: "24AABCK7789F1Z4",
    section: "Section 29",
    type: "REG-17",
    label: "Registration Cancellation SCN",
    state: "Gujarat",
    city: "Surat",
    fy: "2022-23",
    amount: 3960000,
    filed: "04 Jun 2024",
    consultant: consultants.AM,
    risk: "critical",
    status: "Escalated",
    dueInDays: -6,
  },
];

export const nplLocations: StateLocation[] = [
  { name: "Tamil Nadu", code: "TN", city: "Chennai (HQ)", gstin: "33AABCN5567P1Z5", count: 14, demand: 38900000, risk: "critical", tone: "text-red", consultant: consultants.PS },
  { name: "Telangana", code: "TS", city: "Hyderabad", gstin: "36AABCN5567P1Z7", count: 9, demand: 21400000, risk: "high", tone: "text-gold", consultant: consultants.VK },
  { name: "Andhra Pradesh", code: "AP", city: "Visakhapatnam", gstin: "37AABCN5567P1Z9", count: 6, demand: 13200000, risk: "high", tone: "text-gold", consultant: consultants.PS },
  { name: "Karnataka", code: "KA", city: "Bengaluru", gstin: "29AABCN5567P1Z1", count: 5, demand: 9600000, risk: "medium", tone: "text-accent", consultant: consultants.VK },
  { name: "Puducherry", code: "PY", city: "Puducherry", gstin: "34AABCN5567P1Z3", count: 2, demand: 3100000, risk: "low", tone: "text-green", consultant: consultants.PS },
];

export const nplNotices: Notice[] = [
  {
    id: "TN2024DRC01NPL",
    gstin: "33AABCN5567P1Z5",
    section: "Section 74",
    type: "DRC-01",
    label: "Show Cause Notice",
    state: "Tamil Nadu",
    city: "Chennai (HQ)",
    fy: "2023-24",
    amount: 16800000,
    filed: "20 May 2024",
    consultant: consultants.PS,
    risk: "critical",
    status: "Hearing Scheduled",
    dueInDays: 6,
  },
  {
    id: "TS2024ASMT10NPL",
    gstin: "36AABCN5567P1Z7",
    section: "Section 61",
    type: "ASMT-10",
    label: "Scrutiny Notice",
    state: "Telangana",
    city: "Hyderabad",
    fy: "2024-25",
    amount: 5340000,
    filed: "02 Jun 2024",
    consultant: consultants.VK,
    risk: "high",
    status: "Under Review",
    dueInDays: -20,
  },
];

export const dswLocations: StateLocation[] = [
  { name: "Telangana", code: "TS", city: "Hyderabad (HQ)", gstin: "36AAECD3321S1Z8", count: 12, demand: 68400000, risk: "critical", tone: "text-red", consultant: consultants.VK },
  { name: "Odisha", code: "OD", city: "Rourkela", gstin: "21AAECD3321S1Z1", count: 10, demand: 52300000, risk: "critical", tone: "text-red", consultant: consultants.SJ },
  { name: "Chhattisgarh", code: "CG", city: "Raipur", gstin: "22AAECD3321S1Z3", count: 8, demand: 34700000, risk: "high", tone: "text-gold", consultant: consultants.SJ },
  { name: "Jharkhand", code: "JH", city: "Jamshedpur", gstin: "20AAECD3321S1Z5", count: 6, demand: 24100000, risk: "high", tone: "text-gold", consultant: consultants.RN },
  { name: "Karnataka", code: "KA", city: "Bellary", gstin: "29AAECD3321S1Z7", count: 3, demand: 8900000, risk: "medium", tone: "text-accent", consultant: consultants.VK },
];

export const dswNotices: Notice[] = [
  {
    id: "TS2023DRC01DSW",
    gstin: "36AAECD3321S1Z8",
    section: "Section 74",
    type: "DRC-01",
    label: "Show Cause Notice",
    state: "Telangana",
    city: "Hyderabad (HQ)",
    fy: "2022-23",
    amount: 41200000,
    filed: "27 May 2024",
    consultant: consultants.VK,
    risk: "critical",
    status: "Escalated",
    dueInDays: -15,
  },
  {
    id: "OD2024MOV07DSW",
    gstin: "21AAECD3321S1Z1",
    section: "Section 129",
    type: "MOV-07",
    label: "Detention Notice",
    state: "Odisha",
    city: "Rourkela",
    fy: "2024-25",
    amount: 1120000,
    filed: "09 Jun 2024",
    consultant: consultants.SJ,
    risk: "critical",
    status: "Active",
    dueInDays: 1,
  },
];

export const vtxLocations: StateLocation[] = [
  { name: "Tamil Nadu", code: "TN", city: "Tiruppur (HQ)", gstin: "33AABCV8843T1Z4", count: 11, demand: 19800000, risk: "high", tone: "text-gold", consultant: consultants.PS },
  { name: "Gujarat", code: "GJ", city: "Surat", gstin: "24AABCV8843T1Z6", count: 8, demand: 14300000, risk: "high", tone: "text-gold", consultant: consultants.AM },
  { name: "West Bengal", code: "WB", city: "Kolkata", gstin: "19AABCV8843T1Z8", count: 6, demand: 10700000, risk: "medium", tone: "text-accent", consultant: consultants.PS },
  { name: "Punjab", code: "PB", city: "Ludhiana", gstin: "03AABCV8843T1Z1", count: 5, demand: 8200000, risk: "medium", tone: "text-accent", consultant: consultants.MS },
  { name: "Kerala", code: "KL", city: "Kochi", gstin: "32AABCV8843T1Z3", count: 2, demand: 3400000, risk: "low", tone: "text-green", consultant: consultants.PS },
];

export const vtxNotices: Notice[] = [
  {
    id: "TN2024DRC01VTX",
    gstin: "33AABCV8843T1Z4",
    section: "Section 73",
    type: "DRC-01",
    label: "Show Cause Notice",
    state: "Tamil Nadu",
    city: "Tiruppur (HQ)",
    fy: "2023-24",
    amount: 9600000,
    filed: "15 May 2024",
    consultant: consultants.PS,
    risk: "high",
    status: "Active",
    dueInDays: -3,
  },
  {
    id: "GJ2024GSTR3AVTX",
    gstin: "24AABCV8843T1Z6",
    section: "Section 46",
    type: "GSTR-3A",
    label: "Return Defaulter Notice",
    state: "Gujarat",
    city: "Surat",
    fy: "2022-23",
    amount: 2740000,
    filed: "30 May 2024",
    consultant: consultants.AM,
    risk: "high",
    status: "Resolved",
    dueInDays: -160,
  },
];

export const gacLocations: StateLocation[] = [
  { name: "Madhya Pradesh", code: "MP", city: "Indore (HQ)", gstin: "23AABCG2210R1Z6", count: 9, demand: 22600000, risk: "high", tone: "text-gold", consultant: consultants.MS },
  { name: "Maharashtra", code: "MH", city: "Pune", gstin: "27AABCG2210R1Z8", count: 8, demand: 19400000, risk: "high", tone: "text-gold", consultant: consultants.RN },
  { name: "Karnataka", code: "KA", city: "Bengaluru", gstin: "29AABCG2210R1Z1", count: 6, demand: 12800000, risk: "medium", tone: "text-accent", consultant: consultants.VK },
  { name: "Haryana", code: "HR", city: "Gurugram", gstin: "06AABCG2210R1Z3", count: 5, demand: 10100000, risk: "medium", tone: "text-accent", consultant: consultants.MS },
  { name: "Tamil Nadu", code: "TN", city: "Chennai", gstin: "33AABCG2210R1Z5", count: 3, demand: 5600000, risk: "low", tone: "text-green", consultant: consultants.PS },
];

export const gacNotices: Notice[] = [
  {
    id: "MP2024ASMT10GAC",
    gstin: "23AABCG2210R1Z6",
    section: "Section 61",
    type: "ASMT-10",
    label: "Scrutiny Notice",
    state: "Madhya Pradesh",
    city: "Indore (HQ)",
    fy: "2024-25",
    amount: 6720000,
    filed: "07 Jun 2024",
    consultant: consultants.MS,
    risk: "high",
    status: "Active",
    dueInDays: 9,
  },
  {
    id: "MH2023ADT01GAC",
    gstin: "27AABCG2210R1Z8",
    section: "Section 65",
    type: "ADT-01",
    label: "Audit Notice",
    state: "Maharashtra",
    city: "Pune",
    fy: "2022-23",
    amount: 3980000,
    filed: "21 May 2024",
    consultant: consultants.RN,
    risk: "medium",
    status: "Under Review",
    dueInDays: -85,
  },
];

// the form drives the section and the label — never mixed and matched
const forms = [
  { type: "ASMT-10", section: "Section 61", label: "Scrutiny Notice" },
  { type: "DRC-01A", section: "Rule 142(1A)", label: "Pre-SCN Intimation" },
  { type: "DRC-01", section: "Section 73", label: "Show Cause Notice" },
  { type: "DRC-07", section: "Adjudication order", label: "Summary of Order" },
  { type: "GSTR-3A", section: "Section 46", label: "Return Defaulter Notice" },
  { type: "ADT-01", section: "Section 65", label: "Audit Notice" },
  { type: "RFD-08", section: "Section 54", label: "Refund Rejection SCN" },
  { type: "MOV-07", section: "Section 129", label: "Detention Notice" },
  { type: "REG-17", section: "Section 29", label: "Registration Cancellation SCN" },
];

const risks: Risk[] = ["low", "medium", "high", "critical"];
const statuses = ["Active", "Under Review", "Resolved", "Hearing Scheduled", "Escalated"];
const years = ["2021-22", "2022-23", "2023-24", "2024-25"];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// spread of overdue/due-soon/upcoming so the Deadline Tracker has rows in all
// three of its sections, not just "overdue" — cycled by index, not random
const dueDeltas = [
  -441, -393, -357, -320, -280, -240, -200, -180, -150, -120, -100, -90, -75,
  -60, -45, -30, -21, -14, -9, -5, -2, -1, 0, 1, 2, 3, 5, 7, 10, 14, 18, 22,
  25, 29, 35, 50,
];

// the tiles quote a notice count per state, so top each one up to that number.
// index-driven rather than random so the server and client render the same rows
function fillerNotice(location: StateLocation, index: number, seq: number): Notice {
  const form = forms[(location.code.charCodeAt(0) + index) % forms.length];
  const fy = years[index % years.length];
  const perNotice = location.demand / location.count;

  return {
    id: `${location.code}${fy.slice(0, 4)}${form.type}${String(seq).padStart(3, "0")}`,
    gstin: location.gstin,
    section: form.section,
    type: form.type,
    label: form.label,
    state: location.name,
    city: location.city,
    fy,
    amount: Math.round((perNotice * (60 + ((index * 37) % 80))) / 100),
    filed: `${String((index % 28) + 1).padStart(2, "0")} ${months[index % months.length]} ${fy.slice(0, 4)}`,
    consultant: location.consultant,
    risk: risks[index % risks.length],
    status: statuses[index % statuses.length],
    dueInDays: dueDeltas[(location.code.charCodeAt(0) + index * 7) % dueDeltas.length],
  };
}

// every notice in the book for a given client: the curated priority ones
// plus each of its states' filler, topped up to the tile's quoted count
function buildAllNotices(locationList: StateLocation[], curatedList: Notice[]): Notice[] {
  return locationList.flatMap((location) => {
    const curated = curatedList.filter((notice) => notice.state === location.name);
    const filler = Array.from(
      { length: Math.max(location.count - curated.length, 0) },
      (_, index) => fillerNotice(location, index, curated.length + index + 1)
    );

    return [...curated, ...filler];
  });
}

export const maslAllNotices: Notice[] = buildAllNotices(maslLocations, maslNotices);
export const tclAllNotices: Notice[] = buildAllNotices(tclLocations, tclNotices);
export const kaeAllNotices: Notice[] = buildAllNotices(kaeLocations, kaeNotices);
export const nplAllNotices: Notice[] = buildAllNotices(nplLocations, nplNotices);
export const dswAllNotices: Notice[] = buildAllNotices(dswLocations, dswNotices);
export const vtxAllNotices: Notice[] = buildAllNotices(vtxLocations, vtxNotices);
export const gacAllNotices: Notice[] = buildAllNotices(gacLocations, gacNotices);

// per-client views of the three shapes above — what useClientNotices() reads
// so every screen shows only the active client's notices/locations. Keyed by
// plain string (not ClientKey) since the active client key flows in from
// context as a string, from ClientAccount.key in constants/clients.ts
export const locationsByClient: Record<string, StateLocation[]> = {
  masl: maslLocations,
  tcl: tclLocations,
  kae: kaeLocations,
  npl: nplLocations,
  dsw: dswLocations,
  vtx: vtxLocations,
  gac: gacLocations,
};
export const noticesByClient: Record<string, Notice[]> = {
  masl: maslNotices,
  tcl: tclNotices,
  kae: kaeNotices,
  npl: nplNotices,
  dsw: dswNotices,
  vtx: vtxNotices,
  gac: gacNotices,
};
export const allNoticesByClient: Record<string, Notice[]> = {
  masl: maslAllNotices,
  tcl: tclAllNotices,
  kae: kaeAllNotices,
  npl: nplAllNotices,
  dsw: dswAllNotices,
  vtx: vtxAllNotices,
  gac: gacAllNotices,
};

// shared by Command Hub's KPI row, the Header alert pill, Client Management's
// totals and the AI Copilot — one definition of "critical/overdue/due soon"
export function computeNoticeStats(list: Notice[]) {
  return {
    total: list.length,
    critical: list.filter((notice) => notice.risk === "critical").length,
    totalDemand: list.reduce((sum, notice) => sum + notice.amount, 0),
    overdue: list.filter((notice) => notice.dueInDays < 0 && notice.status !== "Resolved").length,
    dueSoon: list.filter((notice) => notice.dueInDays >= 0 && notice.dueInDays <= 7).length,
  };
}

// anything past ₹50 lakh reads as critical money
export function amountTone(amount: number) {
  return amount > 5000000 ? "text-red" : "text-gold";
}

// notices only ever run critical/high in the curated lists, but filler
// notices and the state tiles use all four levels
export function riskTone(risk: string) {
  if (risk === "critical") return "bg-red/12 text-red";
  if (risk === "high") return "bg-gold/12 text-gold";
  if (risk === "medium") return "bg-accent/12 text-accent";
  return "bg-green/12 text-green";
}

export function riskBorder(risk: string) {
  if (risk === "critical") return "border-l-red";
  if (risk === "high") return "border-l-gold";
  if (risk === "medium") return "border-l-accent";
  return "border-l-green";
}

export const surname = (name: string) => name.split(" ").slice(-1)[0];

// overdue or due within 3 days reads red, the rest of the 7-day window gold,
// anything further out green
export function deadlineTone(dueInDays: number) {
  if (dueInDays <= 3) return "text-red";
  if (dueInDays <= 7) return "text-gold";
  return "text-green";
}

export function deadlineLabel(dueInDays: number) {
  return dueInDays < 0
    ? `${Math.abs(dueInDays)}d overdue`
    : `${dueInDays}d left`;
}

// fixed reference point (not `new Date()`) so the due date a filler notice
// gets is the same on the server and the client, and stays the same tomorrow
export const TODAY = new Date("2025-07-01");

export function dueDate(dueInDays: number) {
  const date = new Date(TODAY);
  date.setDate(date.getDate() + dueInDays);
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
