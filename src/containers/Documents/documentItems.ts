export type DocRole = "main" | "supp";

export type DocType =
  | "Notice"
  | "Annexure"
  | "Filed reply"
  | "Acknowledgement"
  | "Evidence";

export type Doc = {
  name: string;
  matter: string;
  client: string;
  role: DocRole;
  type: DocType;
  size: string;
  date: string;
};

export const docs: Doc[] = [
  {
    name: "ASMT-10 Notice.pdf",
    matter: "MH2024ASMT001",
    client: "Mahindra Agri",
    role: "main",
    type: "Notice",
    size: "420 KB",
    date: "14 Jul 2026",
  },
  {
    name: "Annexure A — ITC mismatch.pdf",
    matter: "MH2024ASMT001",
    client: "Mahindra Agri",
    role: "supp",
    type: "Annexure",
    size: "1.2 MB",
    date: "14 Jul 2026",
  },
  {
    name: "Annexure B — supplier list.xlsx",
    matter: "MH2024ASMT001",
    client: "Mahindra Agri",
    role: "supp",
    type: "Annexure",
    size: "86 KB",
    date: "14 Jul 2026",
  },
  {
    name: "DRC-01 Show Cause Notice.pdf",
    matter: "GJ2023DRC001TCL",
    client: "Tata Chemicals",
    role: "main",
    type: "Notice",
    size: "680 KB",
    date: "02 Jul 2026",
  },
  {
    name: "Investigation report.pdf",
    matter: "GJ2023DRC001TCL",
    client: "Tata Chemicals",
    role: "supp",
    type: "Evidence",
    size: "3.4 MB",
    date: "02 Jul 2026",
  },
  {
    name: "Reply DRC-06 (filed).pdf",
    matter: "MH2023DRC001",
    client: "Mahindra Agri",
    role: "main",
    type: "Filed reply",
    size: "240 KB",
    date: "22 Jul 2026",
  },
  {
    name: "Acknowledgement AD270726001284K.pdf",
    matter: "MH2023DRC001",
    client: "Mahindra Agri",
    role: "supp",
    type: "Acknowledgement",
    size: "62 KB",
    date: "23 Jul 2026",
  },
  {
    name: "MOV-07 Detention Notice.pdf",
    matter: "KA2024MOV07",
    client: "Mahindra Agri",
    role: "main",
    type: "Notice",
    size: "310 KB",
    date: "20 Jul 2026",
  },
];

export type DocFilter = "all" | "main" | "supp" | DocType;

// order drives both the pill row and its labels — "all"/"main"/"supp" get a
// friendlier label, the rest just show the type name as-is
export const docFilters: DocFilter[] = [
  "all",
  "main",
  "supp",
  "Notice",
  "Annexure",
  "Filed reply",
  "Acknowledgement",
  "Evidence",
];

export function docFilterLabel(filter: DocFilter) {
  if (filter === "all") return "All";
  if (filter === "main") return "Main notices";
  if (filter === "supp") return "Supporting";
  return filter;
}

export function matchesDocFilter(doc: Doc, filter: DocFilter) {
  if (filter === "all") return true;
  if (filter === "main") return doc.role === "main";
  if (filter === "supp") return doc.role === "supp";
  return doc.type === filter;
}

// the file extension doubles as the tile's icon glyph, same as the mockup
export const docExtension = (name: string) =>
  name.split(".").pop()?.toUpperCase() ?? "";
