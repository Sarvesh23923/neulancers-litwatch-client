import {
  allNoticesByClient,
  computeNoticeStats,
  locationsByClient,
  type ClientKey,
} from "./notices";

export type ConsentStatus = "active" | "expiring" | "expired" | "none";

export type Registration = {
  gstin: string;
  code: string;
  city: string;
  state: string;
  notices: number;
  consent: ConsentStatus;
  validUntil: string;
  lastChecked: string;
};

export type ClientAccount = {
  key: string;
  name: string;
  shortName: string;
  pan: string;
  sector: string;
  dot: string;
  color: string;
  notices: number;
  demand: number;
  overdue: number;
  registrations: Registration[];
  // 12 months, Apr through Mar — read by Command Hub's Notice Intake chart
  trendData: number[];
  resolvedData: number[];
};

// a couple of registrations read as expiring/lapsed so the roster isn't a
// wall of green — index-driven, not random, so it renders the same every time
function consentForIndex(index: number): ConsentStatus {
  if (index % 7 === 6) return "expired";
  if (index % 5 === 4) return "expiring";
  return "active";
}

function validUntilForConsent(consent: ConsentStatus, index: number) {
  if (consent === "expired") return "11 Jul 2026";
  if (consent === "expiring") return "29 Jul 2026";
  if (consent === "none") return "—";
  return `${18 + (index % 10)} Aug 2026`;
}

function lastCheckedForConsent(consent: ConsentStatus) {
  if (consent === "expired") return "15 Jul 08:12";
  if (consent === "none") return "—";
  return "today 08:14";
}

// every client is modelled the same way — registrations built off whichever
// locations array locationsByClient[clientKey] points to
function registrationsFor(clientKey: ClientKey): Registration[] {
  return locationsByClient[clientKey].map((location, index) => {
    const consent = consentForIndex(index);
    return {
      gstin: location.gstin,
      code: location.code,
      city: location.city,
      state: location.name,
      notices: location.count,
      consent,
      validUntil: validUntilForConsent(consent, index),
      lastChecked: lastCheckedForConsent(consent),
    };
  });
}

type ClientDefinition = {
  key: ClientKey;
  name: string;
  shortName: string;
  pan: string;
  sector: string;
  dot: string;
  color: string;
  trendData: number[];
  resolvedData: number[];
};

const clientDefinitions: ClientDefinition[] = [
  {
    key: "masl",
    name: "Mahindra Agri Solutions Ltd.",
    shortName: "Mahindra Agri",
    pan: "AABCM4321K",
    sector: "Agri-Input Manufacturing",
    dot: "M",
    color: "bg-accent",
    trendData: [8, 12, 7, 15, 11, 18, 22, 14, 9, 17, 23, 19],
    resolvedData: [3, 8, 5, 9, 7, 11, 14, 10, 6, 12, 16, 13],
  },
  {
    key: "tcl",
    name: "Tata Chemicals Ltd.",
    shortName: "Tata Chemicals",
    pan: "AATCT6825E",
    sector: "Specialty Chemicals & Pharmaceuticals",
    dot: "T",
    color: "bg-gold",
    trendData: [6, 9, 11, 8, 14, 16, 19, 12, 8, 15, 21, 17],
    resolvedData: [2, 5, 7, 4, 9, 10, 13, 8, 5, 9, 14, 11],
  },
  {
    key: "kae",
    name: "Konkan Agro Exports Ltd.",
    shortName: "Konkan Agro",
    pan: "AABCK7789F",
    sector: "Agro Processing & Exports",
    dot: "K",
    color: "bg-teal",
    trendData: [5, 7, 6, 9, 8, 11, 13, 10, 7, 9, 14, 12],
    resolvedData: [1, 3, 4, 3, 5, 6, 8, 6, 4, 5, 9, 7],
  },
  {
    key: "npl",
    name: "Nilgiri Pharma Ltd.",
    shortName: "Nilgiri Pharma",
    pan: "AABCN5567P",
    sector: "Pharmaceuticals & Life Sciences",
    dot: "N",
    color: "bg-purple",
    trendData: [9, 11, 13, 10, 16, 18, 21, 15, 10, 18, 24, 20],
    resolvedData: [4, 6, 8, 5, 9, 12, 15, 9, 6, 11, 17, 13],
  },
  {
    key: "dsw",
    name: "Deccan Steel Works Ltd.",
    shortName: "Deccan Steel",
    pan: "AAECD3321S",
    sector: "Steel & Metals Manufacturing",
    dot: "D",
    color: "bg-green",
    trendData: [7, 10, 8, 12, 9, 15, 17, 13, 8, 14, 19, 16],
    resolvedData: [2, 4, 3, 6, 4, 7, 10, 7, 3, 8, 11, 9],
  },
  {
    key: "vtx",
    name: "Vasavi Textile Mills Ltd.",
    shortName: "Vasavi Textile",
    pan: "AABCV8843T",
    sector: "Textiles & Apparel",
    dot: "V",
    color: "bg-red",
    trendData: [6, 8, 7, 10, 9, 13, 15, 11, 8, 12, 16, 14],
    resolvedData: [2, 3, 4, 4, 5, 7, 9, 6, 4, 7, 10, 8],
  },
  {
    key: "gac",
    name: "Godavari Auto Components Ltd.",
    shortName: "Godavari Auto",
    pan: "AABCG2210R",
    sector: "Auto Components & Engineering",
    dot: "G",
    color: "bg-azure",
    trendData: [5, 6, 8, 7, 10, 12, 14, 10, 6, 11, 15, 13],
    resolvedData: [1, 2, 3, 3, 4, 6, 8, 5, 3, 6, 9, 7],
  },
];

export const clients: ClientAccount[] = clientDefinitions.map((definition) => {
  const stats = computeNoticeStats(allNoticesByClient[definition.key]);
  return {
    ...definition,
    notices: stats.total,
    demand: stats.totalDemand,
    overdue: stats.overdue,
    registrations: registrationsFor(definition.key),
  };
});

export type GstinRow = Registration & {
  clientKey: string;
  client: string;
  color: string;
};

// flattened, client-tagged view across every registration — what GSTIN
// Connections' table reads, rather than looping clients itself
export const gstinRows: GstinRow[] = clients.flatMap((client) =>
  client.registrations.map((registration) => ({
    ...registration,
    clientKey: client.key,
    client: client.shortName,
    color: client.color,
  }))
);

export function consentTone(consent: ConsentStatus) {
  if (consent === "active") return "bg-green/10 text-green";
  if (consent === "expiring") return "bg-gold/10 text-gold";
  if (consent === "expired") return "bg-red/10 text-red";
  return "bg-surface2 text-text3";
}

export function consentLabel(registration: Registration) {
  if (registration.consent === "active") return "Connected";
  if (registration.consent === "expiring") return `Expires ${registration.validUntil}`;
  if (registration.consent === "expired") return "Lapsed";
  return "Not connected";
}
