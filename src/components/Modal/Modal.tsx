"use client";

type ModalProps = {
  children: React.ReactNode;
  /** width class for the card, e.g. "max-w-[560px]" — defaults to the standard modal width */
  widthClassName?: string;
};

// backdrop + centered card shell shared by every modal in the app 
// Deliberately does NOT close on a backdrop click —
// only the explicit close controls inside each modal (✕, Cancel, Done, ...)
// call their own onClose, so an accidental click outside the card can't lose
// progress on a multi-field form or a multi-step flow like GstAuthModal.
export default function Modal({ children, widthClassName = "max-w-[640px]" }: ModalProps) {
  return (
    <div className="fixed inset-0 z-90 flex items-center justify-center bg-black/30 p-6 backdrop-blur-[3px]">
      <div
        className={`flex max-h-[80vh] w-full flex-col rounded-[14px] bg-surface shadow-[0_20px_60px_rgba(0,0,0,0.2)] ${widthClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
