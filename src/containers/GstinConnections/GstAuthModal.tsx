"use client";

import { useRef, useState } from "react";
import Modal from "@/components/Modal/Modal";
import type { GstinRow } from "@/constants/clients";

type GstAuthModalProps = {
  open: boolean;
  target: GstinRow | null;
  onClose: () => void;
};

const stepNames = ["Registration", "Taxpayer OTP", "Authorised"];

// 3-step read-only authorisation flow: enter the registration, the taxpayer
// approves with an OTP sent by GSTN, then access is granted. Nothing here
// touches real portal state — this mirrors the mockup's simulated flow.
export default function GstAuthModal({ open, target, onClose }: GstAuthModalProps) {
  const [step, setStep] = useState(1);
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  // reset to step 1 whenever the modal transitions from closed to open —
  // adjusted during render (React's documented pattern for this) rather than
  // an effect, so there's no extra render pass just to reset state
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setStep(1);
  }

  if (!open) return null;

  return (
    <Modal>
      <div className="flex shrink-0 items-center justify-between gap-3 rounded-t-[14px] border-b border-border bg-surface2 px-[22px] py-[18px]">
        <h2 className="text-[16px] font-bold text-text">
          Connect a GST Registration
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-app border border-border bg-surface text-[16px] text-text2 hover:border-red hover:text-red"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-[18px]">
        <div className="mb-4 flex overflow-hidden rounded-app border border-border">
          {stepNames.map((name, index) => {
            const num = index + 1;
            const state = step === num ? "on" : step > num ? "done" : "";
            return (
              <div
                key={name}
                className={`flex-1 border-r border-border px-2.5 py-2 text-center text-[10.5px] font-bold last:border-r-0 ${
                  state === "on"
                    ? "bg-accent text-white"
                    : state === "done"
                      ? "bg-green/10 text-green"
                      : "bg-surface2 text-text3"
                }`}
              >
                {num} · {name}
              </div>
            );
          })}
        </div>

        {step === 1 && (
          <>
            <div className="flex flex-col gap-1.5">
              <label className="text-[12.5px] font-semibold text-text">
                GSTIN
              </label>
              <p className="text-[11px] text-text3">
                The registration whose notices you want retrieved
                automatically.
              </p>
              <input
                type="text"
                defaultValue={target?.gstin ?? ""}
                placeholder="27AABCM4321K1Z5"
                className="mt-1 rounded-app border border-border bg-surface px-2.5 py-1.5 font-mono text-[12.5px] text-text outline-none focus:border-accent"
              />
            </div>

            <div className="mt-4 flex flex-col gap-1.5">
              <label className="text-[12.5px] font-semibold text-text">
                GST portal user ID
              </label>
              <p className="text-[11px] text-text3">
                The taxpayer&apos;s portal user name. The password is never
                required.
              </p>
              <input
                type="text"
                placeholder="mahindra_agri_mh"
                className="mt-1 rounded-app border border-border bg-surface px-2.5 py-1.5 font-mono text-[12.5px] text-text outline-none focus:border-accent"
              />
            </div>

            <div className="mt-4 rounded-r-[6px] border-l-[3px] border-accent bg-accent-dim px-3 py-2.5 text-[11.5px] leading-relaxed text-text2">
              An OTP is sent by GSTN to the mobile number registered against
              this GSTIN. The taxpayer enters it to grant read-only access
              to their notices and orders.
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-[5px] border border-border bg-surface px-3 py-2 text-[11px] text-text3 hover:border-accent hover:text-accent"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="cursor-pointer rounded-app bg-accent px-3 py-2 text-[11px] font-semibold text-white hover:opacity-90"
              >
                Send OTP
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="text-[13px] text-text">
              Enter the six digits sent to{" "}
              <strong className="font-mono">•••••• 3210</strong>
            </div>
            <div className="mt-1 text-[11px] text-text3">
              The number registered against {target?.gstin ?? "this GSTIN"}{" "}
              on the GST portal.
            </div>

            <div className="my-[18px] flex justify-center gap-1.5">
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <input
                  key={index}
                  ref={(el) => {
                    otpRefs.current[index] = el;
                  }}
                  maxLength={1}
                  autoFocus={index === 0}
                  onChange={(event) => {
                    if (event.target.value && index < 5) {
                      otpRefs.current[index + 1]?.focus();
                    }
                  }}
                  className="h-[50px] w-[42px] rounded-app border border-border bg-surface text-center font-mono text-[18px] font-semibold text-text outline-none focus:border-accent"
                />
              ))}
            </div>

            <div className="text-center text-[11px] text-text3">
              Valid for 10 minutes ·{" "}
              <button
                type="button"
                className="cursor-pointer text-accent hover:underline"
              >
                Send again
              </button>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="cursor-pointer rounded-[5px] border border-border bg-surface px-3 py-2 text-[11px] text-text3 hover:border-accent hover:text-accent"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="cursor-pointer rounded-app bg-accent px-3 py-2 text-[11px] font-semibold text-white hover:opacity-90"
              >
                Authorise
              </button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="py-1.5 pb-4 text-center">
              <div className="mx-auto mb-3 flex h-[46px] w-[46px] items-center justify-center rounded-full border-[1.5px] border-green bg-green/10 text-[20px] text-green">
                ✓
              </div>
              <div className="text-[15px] font-bold text-text">
                Registration connected
              </div>
              <div className="mt-1 text-[11.5px] text-text3">
                LitWatch will check the portal every morning at 08:10.
              </div>
            </div>

            <div className="rounded-app border border-border bg-surface2 p-3.5">
              <div className="flex items-start gap-2.5 py-1 text-[11.5px] text-text2">
                <b className="shrink-0 font-mono text-green">✓</b>
                Read the notice and order list
              </div>
              <div className="flex items-start gap-2.5 py-1 text-[11.5px] text-text2">
                <b className="shrink-0 font-mono text-green">✓</b>
                Download notice PDFs and annexures
              </div>
              <div className="flex items-start gap-2.5 py-1 text-[11.5px] text-text2">
                <b className="shrink-0 font-mono text-green">✓</b>
                Read replies already filed
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-1.5">
              <label className="text-[12.5px] font-semibold text-text">
                Authorisation valid until
              </label>
              <p className="text-[11px] text-text3">
                You will be reminded a week before it lapses. Retrieval
                pauses until it is renewed.
              </p>
              <div className="mt-1 font-mono text-[13px] font-bold text-text">
                25 Aug 2026
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-app bg-accent px-3 py-2 text-[11px] font-semibold text-white hover:opacity-90"
              >
                Done
              </button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
