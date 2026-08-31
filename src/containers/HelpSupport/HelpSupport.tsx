"use client";

import { useState } from "react";
import { faqs, onboardSteps, supportContact } from "./helpData";

const doneCount = onboardSteps.filter((step) => step.stage === "done").length;

type HelpSupportProps = {
  /** dropped into a Settings tab instead of rendered as its own page — skips
   * the page-level background and padding since Settings already provides those */
  embedded?: boolean;
};

export default function HelpSupport({ embedded = false }: HelpSupportProps) {
  // single-open accordion: first question starts expanded, and opening
  // another closes it rather than stacking multiple answers at once
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq((current) => (current === index ? null : index));
  };

  return (
    <div className={embedded ? "flex flex-col gap-3" : "flex flex-col gap-3 bg-bg p-3 sm:gap-4 sm:p-5"}>
      <div className="flex items-center gap-2 text-[13px] font-bold text-text">
        <span className="text-text2">?</span>
        Help, Support &amp; Onboarding
      </div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
            <div className="flex items-center gap-2 text-[13px] font-bold text-text">
              <span className="h-2 w-2 rounded-full bg-green" />
              Getting Started
            </div>
            <div className="mt-1">
              {onboardSteps.map((step, index) => (
                <div
                  key={step.title}
                  className={`flex items-center gap-3.5 border-b border-border2 py-3.5 last:border-b-0 ${
                    step.stage === "done" ? "opacity-70" : ""
                  }`}
                >
                  <div
                    className={`flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full border text-[11px] font-bold ${
                      step.stage === "done"
                        ? "border-green bg-green text-white"
                        : step.stage === "now"
                          ? "border-accent bg-accent text-white"
                          : "border-border bg-surface2 text-text3"
                    }`}
                  >
                    {step.stage === "done" ? "✓" : index + 1}
                  </div>
                  <div className="flex-1">
                    <div
                      className={`text-[12.5px] font-semibold ${
                        step.stage === "done" ? "text-text3" : "text-text"
                      }`}
                    >
                      {step.title}
                    </div>
                    <div className="mt-0.5 text-[11px] text-text3">
                      {step.detail}
                    </div>
                  </div>
                  {step.stage === "now" && (
                    <button
                      type="button"
                      className="h-6.5 shrink-0 cursor-pointer whitespace-nowrap rounded-app bg-accent px-3 text-[11px] font-semibold text-white hover:opacity-90"
                    >
                      Start
                    </button>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-3.5 rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
              {doneCount} of {onboardSteps.length} complete. Finish setup to
              get the most from the platform.
            </div>
          </div>

          <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
            <div className="flex items-center gap-2 text-[13px] font-bold text-text">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Contact Support
            </div>
            <p className="mt-3 text-[12px] leading-relaxed text-text2">
              Weekdays 9am to 7pm IST. Statutory questions are answered by a
              chartered accountant, not a chatbot.
            </p>
            <div className="mt-1">
              {supportContact.map((row, index) => (
                <div
                  key={row.label}
                  className={`flex items-center justify-between py-2.5 ${
                    index < supportContact.length - 1
                      ? "border-b border-border2"
                      : ""
                  }`}
                >
                  <span className="text-[11.5px] text-text3">{row.label}</span>
                  <span className="text-[12px] font-semibold text-text">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="mt-3.5 h-8 w-full cursor-pointer rounded-app bg-accent text-[11px] font-semibold text-white hover:opacity-90"
            >
              Raise a request
            </button>
          </div>
        </div>

        <div className="rounded-app-lg border border-border bg-surface p-3 shadow-app sm:p-4">
          <div className="flex items-center gap-2 text-[13px] font-bold text-text">
            <span className="h-2 w-2 rounded-full bg-gold" />
            Frequently Asked
          </div>
          <div className="mt-1">
            {faqs.map((faq, index) => {
              const open = openFaq === index;
              return (
                <div
                  key={faq.question}
                  className="border-b border-border2 py-3.5 last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="flex w-full cursor-pointer items-start justify-between gap-2.5 text-left text-[12.5px] font-semibold text-text"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`shrink-0 text-text3 transition-transform duration-200 ${
                        open ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </button>
                  {/* grid-rows 0fr->1fr is what makes this smooth despite the
                      answer's height being unknown — a plain max-height
                      transition would need a guessed cap, this doesn't */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="mt-2 text-[11.5px] leading-relaxed text-text2">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
