import { gstinRows } from "./clients";

// The subscription the practice is on, and what it has drawn against the
// plan this cycle. Lives here rather than inside containers/Subscription
// because the allowances are quoted on three screens — Subscription's meters,
// Sync & API Usage's call budget and the Documents storage KPI — and they
// have to agree.
export const billing = {
  plan: "Practice",
  price: 4500,
  gst: 810,
  total: 5310,
  renews: "01 Aug 2026",
  cycle: "01 Jul – 31 Jul 2026",
  upi: "practice@okhdfcbank",
  used: {
    notices: 47,
    drafts: 38,
    // connected registrations aren't a fixture — they're whatever Client
    // Management currently holds
    gstins: gstinRows.length,
    apiCalls: 1284,
    storage: 2.4,
  },
  cap: {
    notices: 100,
    drafts: 100,
    gstins: 25,
    apiCalls: 5000,
    storage: 25,
  },
};

// what a notice costs once the plan's included count runs out
export const overageRate = 180;
