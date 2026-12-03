"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/** A hollow circle whose 1px stroke is a top-to-bottom gradient (needs `rounded-full p-px` on the element). */
const ring = (from: string, to: string): React.CSSProperties => ({
  background: `linear-gradient(180deg, ${from} 0%, ${to} 100%)`,
  mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  WebkitMaskComposite: "xor",
});

// Figma uses Helvetica Now Display in the chat window; fall back to Helvetica/Arial where it isn't installed.
const helvetica = "font-[family-name:Helvetica_Now_Display,Helvetica,Arial,sans-serif]";

/**
 * STL badge on the hero preview (24px from the image's right edge, 40px from its bottom, as in Figma). Clicking it
 * opens the Saylani Tech Assistant chat window in its place, kept inside the image; the X button or Escape closes it.
 */
export default function StlChat() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    // Spans the image's height minus 40px top and bottom, so the open window always stays inside the image.
    <div className="pointer-events-none absolute inset-y-10 right-12 hidden flex-col items-end justify-end lg:right-[104px] lg:flex">
      {open && (
        <div
          role="dialog"
          aria-label="Saylani Tech Assistant"
          className={`pointer-events-auto z-30 flex h-[616px] max-h-full w-[401px] flex-col gap-2.5 rounded-3xl bg-white p-6 text-left shadow-[0_12px_48px_rgba(0,0,0,0.16)] ${helvetica}`}
        >
          <div className="flex items-center justify-between">
            <Image src="/images/stl-logo.svg" alt="STL" width={53} height={16} className="h-4 w-[52.73px]" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="flex h-6 w-6 cursor-pointer items-center justify-center"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M7 7l10 10M17 7 7 17" stroke="#00000099" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {/* Shrinks (icon first) when the window is shorter than 616px, so the messages and input stay whole. */}
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-2.5 overflow-hidden text-center">
            <Image
              src="/images/stl-agent-icon.svg"
              alt=""
              width={167}
              height={136}
              className="h-auto max-h-[136px] min-h-0 w-auto shrink object-contain"
            />
            <p className="text-2xl font-bold leading-none text-[#000000CC]">Saylani Tech Assistant!</p>
            <p className="max-w-[342px] text-sm leading-[1.5] text-[#00000066]">
              Smart, instant AI support at your fingertips ask questions, explore programs, and get guidance anytime.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <p className="self-end rounded-[16px] rounded-br-[2px] bg-[#EFE7FC] px-2.5 py-3 text-xs font-light leading-[18px] text-black">
              Hey who are you?
            </p>
            <p className="max-w-[216px] self-start rounded-[16px] rounded-tl-[2px] bg-[#F9F5FF] px-2.5 py-3 text-xs font-light leading-[18px] text-black">
              I&apos;m the Saylani Tech Assistant. Ask me about courses, admissions or schedules anytime.
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex h-11 items-center justify-between gap-2.5 rounded-lg border-[0.5px] border-[#0000001F] bg-white px-3 py-1.5"
          >
            <button
              type="button"
              aria-label="Attach a file"
              className="flex h-[29px] w-[30px] shrink-0 cursor-pointer items-center justify-center rounded-[18px]"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M13.6 7.4 8.2 12.8a3.3 3.3 0 0 1-4.7-4.7l5.4-5.4a2.2 2.2 0 0 1 3.1 3.1L6.6 11.2a1.1 1.1 0 0 1-1.6-1.6l5-5"
                  stroke="#909090"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <input
              type="text"
              placeholder="Type your message..."
              className="min-w-0 flex-1 bg-transparent text-xs text-black outline-none placeholder:text-[#909090]"
            />
            <button
              type="submit"
              aria-label="Send"
              className="flex h-[30px] w-[30px] shrink-0 cursor-pointer items-center justify-center rounded-[38px] p-1.5"
              style={{ background: "linear-gradient(180deg, #7F3AED 0%, #FFFFFF 100%)" }}
            >
              <svg width="16" height="15" viewBox="0 0 16 15" fill="none" aria-hidden>
                <path d="M15.2 7.5 1 1l2.6 6.5L1 14l14.2-6.5Z" fill="#F6F6F6" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Hidden while the chat is open; the window takes its place. */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open chat"
        aria-expanded={open}
        className={`pointer-events-auto relative h-[84px] w-[84px] cursor-pointer items-center justify-center ${open ? "hidden" : "flex"}`}
      >
        {/* Two hollow 1px rings with gradient strokes that breathe one after the other (outer 0.4s behind),
            around a purple disc with the white STL mark. */}
        <span
          className="absolute inset-0 animate-ring-breathe rounded-full p-px"
          style={{ ...ring("#7F3AED", "#FFFFFF"), animationDelay: "0.4s" }}
        />
        <span className="absolute inset-1.5 animate-ring-breathe rounded-full p-px" style={ring("#FFFFFF", "#7F3AED")} />
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#7F3AED]">
          <span
            aria-hidden
            className="h-3 w-[39.55px] bg-white"
            style={{
              mask: "url(/images/stl.svg) center / contain no-repeat",
              WebkitMask: "url(/images/stl.svg) center / contain no-repeat",
            }}
          />
        </span>
      </button>
    </div>
  );
}
