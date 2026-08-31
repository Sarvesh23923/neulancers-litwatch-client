import type { Notice } from "@/constants/notices";

export type TaxHeadSplit = {
  cgst: number;
  sgst: number;
  igst: number;
};

export type CategoryBreakup = {
  tax: TaxHeadSplit;
  interest: TaxHeadSplit;
  penalty: TaxHeadSplit;
};

export type PaymentRecord = {
  noticeId: string;
  gstin: string;
  type: string;
  fy: string;
  reference: string;
  demand: CategoryBreakup;
  voluntaryPayment: CategoryBreakup;
  paymentUnderProtest: CategoryBreakup;
  preDeposit: CategoryBreakup;
  balance: CategoryBreakup;
};

export type CategoryKey =
  | "demand"
  | "voluntaryPayment"
  | "paymentUnderProtest"
  | "preDeposit"
  | "balance";

// mirrors "Notice structure.xlsx": 5 categories x 3 heads x 3 tax types
export const categoryColumns: { key: CategoryKey; label: string }[] = [
  { key: "demand", label: "Demand" },
  { key: "voluntaryPayment", label: "Voluntary Payment" },
  { key: "paymentUnderProtest", label: "Payment under Protest" },
  { key: "preDeposit", label: "Pre-deposit" },
  { key: "balance", label: "Balance" },
];

export const headColumns: { key: keyof CategoryBreakup; label: string }[] = [
  { key: "tax", label: "Tax" },
  { key: "interest", label: "Interest" },
  { key: "penalty", label: "Penalty" },
];

export const taxHeadColumns: { key: keyof TaxHeadSplit; label: string }[] = [
  { key: "cgst", label: "CGST" },
  { key: "sgst", label: "SGST" },
  { key: "igst", label: "IGST" },
];

const zeroSplit = (): TaxHeadSplit => ({ cgst: 0, sgst: 0, igst: 0 });

export function addSplit(a: TaxHeadSplit, b: TaxHeadSplit): TaxHeadSplit {
  return { cgst: a.cgst + b.cgst, sgst: a.sgst + b.sgst, igst: a.igst + b.igst };
}

function subtractSplit(a: TaxHeadSplit, b: TaxHeadSplit): TaxHeadSplit {
  return {
    cgst: Math.max(0, a.cgst - b.cgst),
    sgst: Math.max(0, a.sgst - b.sgst),
    igst: Math.max(0, a.igst - b.igst),
  };
}

function scaleSplit(split: TaxHeadSplit, frac: number): TaxHeadSplit {
  return {
    cgst: Math.round(split.cgst * frac),
    sgst: Math.round(split.sgst * frac),
    igst: Math.round(split.igst * frac),
  };
}

// even-indexed notices read as intra-state (CGST+SGST), odd as inter-state
// (IGST only) — index-driven rather than the GSTIN's actual state code, so
// it stays deterministic like the rest of this file's fixture data
function splitHead(amount: number, index: number): TaxHeadSplit {
  if (amount <= 0) return zeroSplit();
  if (index % 2 === 0) {
    const half = Math.round(amount / 2);
    return { cgst: half, sgst: amount - half, igst: 0 };
  }
  return { cgst: 0, sgst: 0, igst: amount };
}

const voluntaryFracs = [0.05, 0.1, 0.15, 0.2, 0.25];
const protestFracs = [0.1, 0.05, 0.2, 0.15, 0.1];
const bankCodes = ["HDFC", "ICIC", "SBIN", "AXIS", "PUNB", "KKBK"];

// GST payment challans carry a CIN (bank code + a 14-digit CPIN) once the
// bank processes them — this mirrors that shape, index-driven like the rest
// of this file's fixture data rather than random
function buildReference(notice: Notice, index: number): string {
  const bank = bankCodes[index % bankCodes.length];
  const fyCode = `${notice.fy.slice(2, 4)}${notice.fy.slice(5, 7)}`;
  const serial = String(100000000 + index * 3121).slice(-9);
  return `${bank}${fyCode}${serial}`;
}

// deterministic payment breakup per notice — tax/interest/penalty split of
// the demand, then voluntary payment / payment under protest / statutory
// pre-deposit (10% of disputed tax, the standard first-appeal rate) chipped
// off it, with whatever's left over as the balance
function buildRecord(notice: Notice, index: number): PaymentRecord {
  const taxAmount = Math.round(notice.amount * 0.7);
  const interestAmount = Math.round(notice.amount * 0.2);
  const penaltyAmount = notice.amount - taxAmount - interestAmount;

  const demand: CategoryBreakup = {
    tax: splitHead(taxAmount, index),
    interest: splitHead(interestAmount, index),
    penalty: splitHead(penaltyAmount, index),
  };

  const voluntaryFrac = voluntaryFracs[index % voluntaryFracs.length];
  const protestFrac = protestFracs[index % protestFracs.length];

  const voluntaryPayment: CategoryBreakup = {
    tax: scaleSplit(demand.tax, voluntaryFrac),
    interest: zeroSplit(),
    penalty: zeroSplit(),
  };

  const paymentUnderProtest: CategoryBreakup = {
    tax: scaleSplit(demand.tax, protestFrac),
    interest: scaleSplit(demand.interest, protestFrac / 2),
    penalty: zeroSplit(),
  };

  const preDeposit: CategoryBreakup = {
    tax: scaleSplit(demand.tax, 0.1),
    interest: zeroSplit(),
    penalty: zeroSplit(),
  };

  const paidTax = addSplit(
    addSplit(voluntaryPayment.tax, paymentUnderProtest.tax),
    preDeposit.tax
  );

  const balance: CategoryBreakup = {
    tax: subtractSplit(demand.tax, paidTax),
    interest: subtractSplit(demand.interest, paymentUnderProtest.interest),
    penalty: demand.penalty,
  };

  return {
    noticeId: notice.id,
    gstin: notice.gstin,
    type: notice.type,
    fy: notice.fy,
    reference: buildReference(notice, index),
    demand,
    voluntaryPayment,
    paymentUnderProtest,
    preDeposit,
    balance,
  };
}

export function buildPaymentRecords(notices: Notice[]): PaymentRecord[] {
  return notices.map((notice, index) => buildRecord(notice, index));
}

const splitTotal = (split: TaxHeadSplit) => split.cgst + split.sgst + split.igst;

export function categoryTotal(breakup: CategoryBreakup): number {
  return splitTotal(breakup.tax) + splitTotal(breakup.interest) + splitTotal(breakup.penalty);
}

export type PaymentSummary = {
  demand: number;
  paid: number;
  balance: number;
  paidPct: number;
  outstandingPct: number;
};

const pct = (part: number, whole: number) =>
  whole > 0 ? Math.min(100, Math.max(0, Math.round((part / whole) * 100))) : 0;

// the three categories that represent money actually moved against the
// demand — pre-deposit included, since it's paid to the department even
// though it's refundable if the appeal succeeds
export function paymentSummary(record: PaymentRecord): PaymentSummary {
  const demand = categoryTotal(record.demand);
  const paid =
    categoryTotal(record.voluntaryPayment) +
    categoryTotal(record.paymentUnderProtest) +
    categoryTotal(record.preDeposit);
  const balance = categoryTotal(record.balance);

  return { demand, paid, balance, paidPct: pct(paid, demand), outstandingPct: pct(balance, demand) };
}

export function aggregateSummary(records: PaymentRecord[]): PaymentSummary {
  const totals = records.reduce(
    (sum, record) => {
      const summary = paymentSummary(record);
      return {
        demand: sum.demand + summary.demand,
        paid: sum.paid + summary.paid,
        balance: sum.balance + summary.balance,
      };
    },
    { demand: 0, paid: 0, balance: 0 }
  );

  return {
    ...totals,
    paidPct: pct(totals.paid, totals.demand),
    outstandingPct: pct(totals.balance, totals.demand),
  };
}

// higher outstanding share reads as more urgent — red once most of the
// demand is still unpaid, green once it's fully cleared
export function outstandingTone(pct: number): string {
  if (pct <= 0) return "bg-green";
  if (pct >= 70) return "bg-red";
  return "bg-gold";
}

export function rupeesCompact(amount: number): string {
  if (amount <= 0) return "—";
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)}Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)}L`;
  if (amount >= 1000) return `₹${(amount / 1000).toFixed(1)}K`;
  return `₹${amount}`;
}
