"use client";

import { useState } from "react";
import { useActiveClient } from "@/wrappers/ActiveClientProvider";
import { answerQuery, greetingFor, suggestedPrompts } from "./copilotResponses";

type Message = {
  role: "ai" | "user";
  text: string;
};

type AiCopilotSheetProps = {
  open: boolean;
  onClose: () => void;
};

// right-side panel — toggled from Header's "Ask AI" button and the Sidebar's
// "AI Copilot" nav item (AppShell owns the open state both write to, see
// AppShell.tsx). Not a modal: no backdrop, and it stays mounted so the
// conversation survives closing and reopening it instead of resetting.
// Always a normal flex item next to the workspace column in AppShell's row
// (never `fixed`), so animating its width pushes and shrinks the workspace
// instead of covering it — VS Code's side-panel behaviour, at every size.
// Width itself is fluid: below `sm` there isn't room for both panel and
// workspace, so it takes the full available width; from `sm` up it scales
// with the viewport (clamp) up to a comfortable 370px cap, so the workspace
// never gets squeezed to the point of being unusable on laptop-ish widths.
//
// The panel's actual content sits in an inner layer pinned to the right edge
// at a constant (breakpoint-appropriate) width — only the outer layer's
// width animates. That means the content itself never reflows frame-by-frame
// mid-transition (which is what reads as jumpy/flickery when a full-width
// mobile panel's text keeps re-wrapping as it grows) — the outer box just
// reveals progressively more of an already fully-laid-out panel, like a wipe.
export default function AiCopilotSheet({ open, onClose }: AiCopilotSheetProps) {
  const { clientKey } = useActiveClient();
  const [messages, setMessages] = useState<Message[]>([
    { role: "ai", text: greetingFor(clientKey) },
  ]);
  const [input, setInput] = useState("");

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((current) => [...current, { role: "user", text: trimmed }]);
    setInput("");

    // mirrors the mockup's short delay before the reply lands, so it doesn't
    // read as an instant lookup
    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        { role: "ai", text: answerQuery(trimmed, clientKey) },
      ]);
    }, 550);
  };

  return (
    <div
      className={`relative h-full shrink-0 overflow-hidden transition-[width] duration-300 ease-out ${
        open ? "w-full sm:w-[clamp(300px,40vw,370px)]" : "w-0"
      }`}
    >
      <div className="absolute inset-y-0 right-0 flex w-screen flex-col border-l border-border bg-surface sm:w-[clamp(300px,40vw,370px)]">
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border bg-surface2 px-4 py-3.5">
          <div className="flex items-center gap-2 text-[14px] font-bold text-text">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            LitWatch AI Copilot
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-[26px] w-[26px] cursor-pointer items-center justify-center rounded-[5px] border border-border text-[14px] text-text2 hover:border-red hover:text-red"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto bg-bg p-3.5">
          <div className="flex flex-col gap-2.5">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[92%] whitespace-pre-line rounded-[10px] px-3 py-2.5 text-[12.5px] leading-relaxed ${
                  message.role === "user"
                    ? "self-end bg-accent text-white"
                    : "self-start border border-border bg-surface shadow-app"
                }`}
              >
                <div
                  className={`mb-1 text-[10px] font-bold uppercase tracking-wide ${
                    message.role === "user" ? "text-white/70" : "text-accent"
                  }`}
                >
                  {message.role === "user" ? "You" : "LitWatch AI"}
                </div>
                {message.text}
              </div>
            ))}
          </div>
        </div>

        <div className="shrink-0 border-t border-border bg-surface2 p-3">
          <div className="mb-2 flex flex-wrap gap-1.5">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => send(prompt)}
                className="cursor-pointer rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] text-text2 shadow-app hover:border-accent hover:bg-accent-dim hover:text-accent"
              >
                {prompt}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") send(input);
              }}
              placeholder="Ask about notices, deadlines, risk…"
              className="flex-1 rounded-app border border-border bg-surface px-3 py-2 text-[12.5px] text-text outline-none focus:border-accent"
            />
            <button
              type="button"
              onClick={() => send(input)}
              className="flex h-[34px] w-[34px] shrink-0 cursor-pointer items-center justify-center rounded-app bg-accent text-white hover:opacity-85"
            >
              ➤
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
