"use client";

import Image from "next/image";
import { useState } from "react";

const items = [
  {
    q: "What is SAYLBOT?",
    a: "SAYLBOT is an AI agent builder that turns your website content into a custom chatbot to help visitors find answers, 24/7.",
  },
  {
    q: "How does SAYLBOT learn about my website?",
    a: "Paste your link and SAYLBOT reads every page, then builds an agent that knows your business.",
  },
  {
    q: "How does the AI agent answer questions?",
    a: "Every reply comes from your own pages, with the source attached.",
  },
  {
    q: "Can I customize my AI agent?",
    a: "Yes. Match your brand color, avatar and placement in a few clicks.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="about" className="bg-white py-10">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-6 xl:px-20">
        <div className="mx-auto flex max-w-[454px] flex-col gap-6 text-center">
          <h2 className="text-4xl font-normal leading-none text-black md:text-[60px]">
            A little more <br />
            about <span className="font-extrabold">Saylbot</span>.
          </h2>
          <p className="text-lg">
            Everything You Need to Know Before Starting Your First Conversation
            with SAYLBOT
          </p>
        </div>
        <div className="relative flex flex-col gap-5">
          <Image
            src="/images/bot-image-1.svg"
            alt=""
            width={118}
            height={118}
            className="pointer-events-none absolute -top-[82px] right-[100px] z-0 hidden md:block"
          />
          {items.map((item, i) => (
            <button
              key={item.q}
              type="button"
              onClick={() => setOpen(open === i ? -1 : i)}
              className="relative z-10 flex items-start justify-between gap-6 rounded-xl bg-[#f4f4f4] p-6 text-left"
              aria-expanded={open === i}
            >
              <span className="flex flex-col gap-[22px]">
                <span
                  className={`flex min-h-7 items-center leading-none text-black ${open === i ? "text-xl md:text-[22px]" : "text-xl"}`}
                >
                  {item.q}
                </span>
                {open === i && <span className="max-w-[864px] text-base leading-6 text-[#00000099]">{item.a}</span>}
              </span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center text-2xl leading-none text-primary" aria-hidden>
                {open === i ? "−" : "+"}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
