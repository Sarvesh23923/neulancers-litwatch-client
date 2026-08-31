// Plans and invoices are only read on this screen, so they stay colocated
// rather than going into constants/ — unlike the current plan's allowances,
// which Sync & API Usage and Documents quote too (constants/billing.ts).

export type Plan = {
  name: string;
  price: number;
  notices: number;
  gstins: number;
  storage: string;
  users: string;
};

export const plans: Plan[] = [
  { name: "Solo", price: 2500, notices: 40, gstins: 5, storage: "10 GB", users: "1 user" },
  { name: "Practice", price: 4500, notices: 100, gstins: 25, storage: "25 GB", users: "1 user" },
  { name: "Firm", price: 9500, notices: 300, gstins: 100, storage: "100 GB", users: "Up to 8 users" },
];

// Where the cycle lands at the current run rate. A fixture — there's no
// per-day usage series in the mock to project from.
export const projectedNotices = 62;

export type Invoice = {
  no: string;
  date: string;
  period: string;
  base: number;
  gst: number;
  total: number;
  status: string;
};

export const invoices: Invoice[] = [
  { no: "LX/26-27/0042", date: "01 Jul 2026", period: "Jul 2026", base: 4500, gst: 810, total: 5310, status: "Paid" },
  { no: "LX/26-27/0031", date: "01 Jun 2026", period: "Jun 2026", base: 4500, gst: 810, total: 5310, status: "Paid" },
  { no: "LX/26-27/0019", date: "01 May 2026", period: "May 2026", base: 4500, gst: 810, total: 5310, status: "Paid" },
  { no: "LX/26-27/0008", date: "01 Apr 2026", period: "Apr 2026", base: 2500, gst: 450, total: 2950, status: "Paid" },
];
