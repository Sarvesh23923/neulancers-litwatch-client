export type ApiCall = {
  name: string;
  calls: number;
  when: string;
};

export const apiCalls: ApiCall[] = [
  { name: "Notice list (NOTCELIST)", calls: 620, when: "Once per connected GSTIN each morning" },
  { name: "Notice details (NOTCEDETAILS)", calls: 318, when: "Once for every new notice found" },
  { name: "Document download (DOCDOWNLOAD)", calls: 331, when: "Notice PDF and each annexure" },
  { name: "Authentication", calls: 15, when: "Session token, refreshed hourly" },
];

export type SyncStatus = "ok" | "consent";

export type SyncRun = {
  time: string;
  gstin: string;
  seen: number;
  found: number;
  status: SyncStatus;
};

export const syncLog: SyncRun[] = [
  { time: "26 Jul 08:14", gstin: "27AABCM4321K1Z5", seen: 18, found: 0, status: "ok" },
  { time: "26 Jul 08:14", gstin: "33AABCM4321K1Z1", seen: 12, found: 0, status: "ok" },
  { time: "26 Jul 08:14", gstin: "29AABCM4321K1Z9", seen: 8, found: 0, status: "ok" },
  { time: "26 Jul 08:13", gstin: "24AABCM4321K1Z3", seen: 15, found: 1, status: "ok" },
  { time: "26 Jul 08:13", gstin: "07AABCM4321K1Z7", seen: 0, found: 0, status: "consent" },
  { time: "25 Jul 08:12", gstin: "27AABCM4321K1Z5", seen: 18, found: 2, status: "ok" },
  { time: "25 Jul 08:12", gstin: "33AABCM4321K1Z1", seen: 12, found: 1, status: "ok" },
  { time: "24 Jul 08:11", gstin: "07AABCM4321K1Z7", seen: 0, found: 0, status: "consent" },
];

export function syncStatusTone(status: SyncStatus) {
  return status === "ok" ? "bg-green/10 text-green" : "bg-red/10 text-red";
}

export function syncStatusLabel(status: SyncStatus) {
  return status === "ok" ? "Checked" : "Authorisation lapsed";
}
