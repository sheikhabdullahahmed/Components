"use client";

import Image from "next/image";
import { useState } from "react";

const themes = ["#4735fd", "#0ea5e9", "#10b981", "#f97316", "#17112e"];

type Avatar = "bot" | "star" | "user";

function StarIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 11 11" fill="none" aria-hidden>
      <path
        d="M5.25 0.58 6.71 3.79 9.92 4.08 7.58 6.42 8.17 9.92 5.25 8.17 2.33 9.92 2.92 6.42 0.58 4.08 3.79 3.79Z"
        stroke={color}
        strokeWidth="1.17"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function UserIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden>
      <circle cx="7" cy="4.67" r="2.33" stroke={color} strokeWidth="1.17" />
      <path d="M2.33 12.25a4.67 4.67 0 0 1 9.33 0" stroke={color} strokeWidth="1.17" strokeLinecap="round" />
    </svg>
  );
}

function AvatarIcon({ avatar, size, color }: { avatar: Avatar; size: number; color: string }) {
  if (avatar === "bot") {
    return (
      <Image
        src="/images/bot-image.svg"
        alt=""
        width={size}
        height={size}
        className="rotate-[4.83deg]"
        style={{ width: size, height: size }}
      />
    );
  }
  return avatar === "star" ? <StarIcon size={size * 0.7} color={color} /> : <UserIcon size={size * 0.85} color={color} />;
}

/** "Make it yours" feature card: the settings panel drives the chat preview below it. */
export default function CustomizeCard() {
  const [theme, setTheme] = useState(themes[0]);
  const [side, setSide] = useState<"left" | "right">("right");
  const [avatar, setAvatar] = useState<Avatar>("bot");

  return (
    <div className="relative min-h-[384px] overflow-hidden rounded-2xl border-[0.5px] border-[#0000001F] bg-white">
      <Image
        src="/images/bg-image.svg"
        alt=""
        width={410}
        height={259}
        className="h-[259px] w-full object-cover"
      />
      {/* Blurred brand glow along the top edge. */}
      <div className="absolute inset-x-0 -top-4 h-[34px] bg-primary opacity-40 blur-2xl" />

      {/* Widget settings panel */}
      {/* 43px from each card edge, as in Figma (325 wide in the 410 card), so it keeps that margin when the card narrows. */}
      <div className="absolute left-1/2 top-6 flex w-[calc(100%-86px)] -translate-x-1/2 flex-col gap-[14px] rounded-2xl bg-white px-4 py-[14px] text-xs font-medium leading-none text-[#5b5573]">
        <div className="flex h-[22px] items-center justify-between">
          Theme
          <span className="flex gap-2">
            {themes.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setTheme(c)}
                aria-label={`Theme ${c}`}
                aria-pressed={theme === c}
                className="h-[22px] w-[22px] cursor-pointer rounded-full transition-shadow"
                style={{ background: c, boxShadow: theme === c ? `0 0 0 2px #FFFFFF, 0 0 0 4px ${c}` : undefined }}
              />
            ))}
          </span>
        </div>
        <div className="flex h-[30px] items-center justify-between">
          Position
          <span className="flex h-[30px] items-center rounded-[10px] bg-white p-[3px]">
            {(["left", "right"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSide(s)}
                aria-pressed={side === s}
                className={`cursor-pointer rounded-lg px-3 py-[5px] capitalize transition-colors ${side === s ? "font-semibold text-white" : ""}`}
                style={{ background: side === s ? theme : undefined }}
              >
                {s}
              </button>
            ))}
          </span>
        </div>
        <div className="flex h-[26px] items-center justify-between">
          Avatar
          <span className="flex gap-2">
            {(["bot", "star", "user"] as const).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAvatar(a)}
                aria-label={`Avatar ${a}`}
                aria-pressed={avatar === a}
                className={`flex h-[26px] w-[26px] cursor-pointer items-center justify-center rounded-[9px] transition-colors ${avatar === a ? "" : "border-[0.5px] border-[#0000001F] bg-white"}`}
                style={{ background: avatar === a ? theme : undefined }}
              >
                <AvatarIcon avatar={a} size={16} color={avatar === a ? "#FFFFFF" : "#00000099"} />
              </button>
            ))}
          </span>
        </div>
      </div>

      {/* Chat bubble + launcher, as the visitor sees it */}
      <div
        className={`absolute inset-x-6 top-[184px] flex items-center gap-4 ${side === "right" ? "justify-end" : "flex-row-reverse justify-end"}`}
      >
        <span
          className={`whitespace-nowrap rounded-[14px] px-[13px] py-2 text-sm leading-none text-white transition-colors ${side === "right" ? "rounded-br-[4px]" : "rounded-bl-[4px]"}`}
          style={{ background: theme }}
        >
          Hi! How can I help?
        </span>
        <span
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors"
          style={{ background: theme, boxShadow: `0 0 0 6px ${theme}24` }}
        >
          <AvatarIcon avatar={avatar} size={22} color="#FFFFFF" />
        </span>
      </div>

      <div className="absolute inset-x-0 top-[273px] bottom-0 bg-white">
        <div className="absolute left-6 top-[10px] flex w-[317px] max-w-[calc(100%-48px)] flex-col gap-1.5">
          <h3 className="text-xl font-medium leading-none tracking-[-0.2px] text-black">Make it yours</h3>
          <p className="text-[15px] leading-[23.25px] text-[#00000099]">
            Match your brand color, avatar and placement in a few clicks.
          </p>
        </div>
      </div>
    </div>
  );
}
