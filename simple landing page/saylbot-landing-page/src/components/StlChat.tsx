"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Msg = { from: "bot" | "user"; text: string };

// Demo only (no API): this conversation auto-plays once when the window opens.
const conversation: Msg[] = [
  { from: "user", text: "Hey who are you?" },
  { from: "bot", text: "I'm the Saylani Tech Assistant. Ask me about our services, projects or how we can help your business." },
  { from: "user", text: "What services do you offer?" },
  { from: "bot", text: "We build websites, mobile apps, AI solutions and custom software for businesses." },
  { from: "user", text: "How do I start a project?" },
  { from: "bot", text: "Tap \"Let's talk\" and share your idea. Our team will get back to you with a plan and a quote." },
];

// Answers when the visitor types (keys are lower-case); anything else gets `fallbackReply`.
const botReplies: Record<string, string> = {
  hi: "Hi there! How can I help your business today?",
  hello: "Hello! How can I help your business today?",
  "hey who are you?": "I'm the Saylani Tech Assistant. Ask me about our services, projects or how we can help your business.",
  "what services do you offer?": "We build websites, mobile apps, AI solutions and custom software for businesses.",
  "how do i start a project?": "Tap \"Let's talk\" and share your idea. Our team will get back to you with a plan and a quote.",
  "how much does it cost?": "It depends on the project. Share your idea and we'll send you a free quote.",
};
const fallbackReply = "Thank you! Our team will get back to you shortly.";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Message entrance, typing-dot wave, send-button feedback, the hidden scrollbar and the soft top fade of the body.
const chatStyles = `
@keyframes stl-fadeBot { from { opacity: 0; transform: translateX(-8px); } to { opacity: 1; transform: translateX(0); } }
@keyframes stl-fadeUsr { from { opacity: 0; transform: translateX(8px); } to { opacity: 1; transform: translateX(0); } }
@keyframes stl-bounce { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-5px); } }
.stl-msg-bot { animation: stl-fadeBot 0.3s ease both; }
.stl-msg-usr { animation: stl-fadeUsr 0.3s ease both; }
.stl-dot { animation: stl-bounce 1.2s infinite; }
.stl-send { transition: opacity .15s, transform .1s; }
.stl-send:not(:disabled):hover { opacity: 0.85; }
.stl-send:not(:disabled):active { transform: scale(0.95); }
.stl-body { scrollbar-width: none; scroll-behavior: smooth; -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 32px); mask-image: linear-gradient(to bottom, transparent 0, #000 32px); }
.stl-body::-webkit-scrollbar { display: none; }
`;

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
      {open && <ChatWindow onClose={() => setOpen(false)} />}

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

/**
 * The Saylani Tech Assistant window (demo, no API). Mounted only while open, so each opening starts fresh: after
 * 700ms the `conversation` auto-plays once (bot: typing dots 1000ms, then the message, pause 1400ms; user: wait
 * 300ms, show, pause 800ms). Typing stops the auto-play; sent messages get a reply from `botReplies` after a short
 * typing pause. The body scrolls smoothly to the newest message.
 */
function ChatWindow({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const interacted = useRef(false);
  const body = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    let cancelled = false;
    const stopped = () => cancelled || interacted.current;
    (async () => {
      await sleep(700);
      for (const msg of conversation) {
        if (stopped()) return;
        if (msg.from === "bot") {
          setTyping(true);
          await sleep(1000);
          if (stopped()) return;
          setTyping(false);
          setMessages((m) => [...m, msg]);
          await sleep(1400);
        } else {
          await sleep(300);
          if (stopped()) return;
          setMessages((m) => [...m, msg]);
          await sleep(800);
        }
      }
    })();
    const pending = timers.current;
    return () => {
      cancelled = true;
      pending.forEach(clearTimeout);
    };
  }, []);

  // Keep the newest message (or the typing dots) in view.
  useEffect(() => {
    const el = body.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  const stopAutoPlay = () => {
    if (interacted.current) return;
    interacted.current = true;
    setTyping(false);
  };

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (typing || !trimmed) return;
    stopAutoPlay();
    setMessages((m) => [...m, { from: "user", text: trimmed }]);
    setInput("");
    timers.current.push(
      window.setTimeout(() => setTyping(true), 100),
      window.setTimeout(() => {
        setTyping(false);
        setMessages((m) => [...m, { from: "bot", text: botReplies[trimmed.toLowerCase()] ?? fallbackReply }]);
      }, 850),
    );
  };

  const bubble = "rounded-[16px] px-2.5 py-3 text-xs font-light leading-[18px] text-black";

  return (
    <div
      role="dialog"
      aria-label="Saylani Tech Assistant"
      className={`pointer-events-auto z-30 flex h-[616px] max-h-full w-[401px] flex-col gap-2.5 rounded-3xl bg-white p-6 text-left shadow-[0_12px_48px_rgba(0,0,0,0.16)] ${helvetica}`}
    >
      <style>{chatStyles}</style>
      <div className="flex items-center justify-between">
        <Image src="/images/stl-logo.svg" alt="STL" width={53} height={16} className="h-4 w-[52.73px]" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close chat"
          className="flex h-6 w-6 cursor-pointer items-center justify-center"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M7 7l10 10M17 7 7 17" stroke="#00000099" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Welcome block and messages scroll together (scrollbar hidden); the welcome block stays centred until the
          messages need the room. */}
      <div ref={body} className="stl-body flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto pt-6">
        <div className="flex flex-1 flex-col items-center justify-center gap-2.5 text-center">
          <Image src="/images/stl-agent-icon.svg" alt="" width={167} height={136} className="h-[136px] w-auto shrink-0" />
          <p className="text-2xl font-bold leading-none text-[#000000CC]">Saylani Tech Assistant!</p>
          <p className="max-w-[342px] text-sm leading-[1.5] text-[#00000066]">
            Smart, instant AI support at your fingertips ask questions, explore programs, and get guidance anytime.
          </p>
        </div>

        {messages.map((m, i) =>
          m.from === "user" ? (
            <p key={i} className={`stl-msg-usr max-w-[80%] self-end rounded-br-[2px] bg-[#EFE7FC] ${bubble}`}>
              {m.text}
            </p>
          ) : (
            <p key={i} className={`stl-msg-bot max-w-[216px] self-start rounded-tl-[2px] bg-[#F9F5FF] ${bubble}`}>
              {m.text}
            </p>
          ),
        )}
        {typing && (
          <span className="stl-msg-bot flex gap-1 self-start rounded-[16px] rounded-tl-[2px] bg-[#F9F5FF] px-3 py-3.5" aria-label="Typing">
            {[0, 0.2, 0.4].map((delay) => (
              <span key={delay} className="stl-dot h-1.5 w-1.5 rounded-full bg-[#7F3AED]" style={{ animationDelay: `${delay}s` }} />
            ))}
          </span>
        )}
      </div>

      {/* Pill input with the send button as a separate square beside it; the button is faded until there's text. */}
      <form onSubmit={send} className="flex shrink-0 items-center gap-2.5">
        <input
          type="text"
          value={input}
          onChange={(e) => {
            stopAutoPlay();
            setInput(e.target.value);
          }}
          placeholder="Type your message..."
          className="h-10 min-w-0 flex-1 rounded-full border border-[#0000001F] bg-white px-5 text-sm text-black outline-none transition-colors placeholder:text-[#909090] focus:border-[#7F3AED]"
        />
        <button
          type="submit"
          aria-label="Send"
          disabled={!input.trim()}
          className="stl-send flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[linear-gradient(180deg,#A47BF5_0%,#7F3AED_100%)] disabled:cursor-default disabled:opacity-50"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
            <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </form>
    </div>
  );
}
