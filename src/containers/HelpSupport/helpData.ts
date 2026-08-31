export type OnboardStage = "done" | "now" | "upcoming";

export type OnboardStep = {
  title: string;
  detail: string;
  stage: OnboardStage;
};

export const onboardSteps: OnboardStep[] = [
  { title: "Practice details", detail: "Name, membership number and letterhead", stage: "done" },
  { title: "Add your first client", detail: "Legal name, PAN and registrations", stage: "done" },
  { title: "Connect a GSTIN", detail: "Authorise portal retrieval with the taxpayer OTP", stage: "done" },
  { title: "Process your first notice", detail: "Upload or forward one, and watch it through the workbench", stage: "now" },
  { title: "Approve your first reply", detail: "Review the draft, edit, approve and render on letterhead", stage: "upcoming" },
  { title: "Record a filing", detail: "Close the loop with the ARN and acknowledgement", stage: "upcoming" },
];

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: "Does LitWatch file replies on the GST portal?",
    answer:
      "No. LitWatch drafts and renders the reply on your letterhead; your team files it on the portal and records the ARN here. The chartered accountant remains the professional of record throughout.",
  },
  {
    question: "How are deadlines calculated?",
    answer:
      "From the notice form and the date of service, against a statutory registry reviewed and signed off by a practising CA. Where a notice specifies its own period, the notice governs. Deadlines are computed by code, never by the AI.",
  },
  {
    question: "What happens if the AI misreads a notice?",
    answer:
      "Every extracted field carries a confidence score. Anything below your threshold goes to the Review Queue with the specific fields flagged, rather than flowing silently into a draft.",
  },
  {
    question: "Can the AI cite case law?",
    answer:
      "Not by default. Citations are limited to the statute and circulars LitWatch maintains, so nothing unverifiable reaches a filing. Curated case law can be enabled in Settings.",
  },
  {
    question: "Why does portal access need renewing?",
    answer:
      "The GST portal permits unattended API access for a maximum of 30 days. After that a fresh OTP is required, sent to the taxpayer's registered mobile. LitWatch tracks expiry and reminds you before retrieval pauses.",
  },
  {
    question: "Where is our data stored?",
    answer:
      "In a database dedicated to your practice, in the Mumbai region. No other practice shares it. Export and deletion are single operations.",
  },
];

export const supportContact = [
  { label: "Email", value: "support@litwatch.in" },
  { label: "Phone", value: "+91 80 4567 8900" },
  { label: "Response time", value: "Within 4 working hours" },
];
