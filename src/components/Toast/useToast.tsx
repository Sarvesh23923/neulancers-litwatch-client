"use client";

import { useCallback, useEffect, useState } from "react";

// tiny transient confirmation banner — used by Notice Workbench for actions
// that don't otherwise change what's on screen (saving a fix, approving a
// draft, recording a filing). Self-contained rather than a global toast
// stack since nothing else in the app needs one yet.
export function useToast() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [message]);

  const showToast = useCallback((next: string) => setMessage(next), []);

  const toastNode = message ? (
    <div className="fixed bottom-5 right-5 z-[100] max-w-[320px] rounded-app border border-border bg-surface px-4 py-2.5 text-[12px] font-semibold text-text shadow-app-md">
      {message}
    </div>
  ) : null;

  return { toastNode, showToast };
}
