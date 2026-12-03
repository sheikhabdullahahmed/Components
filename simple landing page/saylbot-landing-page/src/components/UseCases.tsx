import Image from "next/image";
import ScrollProgress from "./ScrollProgress";

// Scroll animation: the bot rises under the button, then the cards slide into it and vanish behind it.
const CARD_W = 288;
const CARD_H = 157;
const TARGET_X = 720;
const TARGET_Y = 880;
const PULL = 0.9;

type UseCase = {
  title: string;
  color: string;
  bg: string;
  icon?: string;
  x: number;
  y: number;
  rotate: number;
};

const cases: UseCase[] = [
  { title: "LMS Platform", color: "#0ea5e9", bg: "#e6f7ff", icon: "/images/click-image.svg", x: 102, y: 146, rotate: -8.34 },
  { title: "CMS Platform", color: "#f97316", bg: "#fff9f4", icon: "/images/setting.svg", x: 598, y: 59, rotate: -6.19 },
  { title: "Customer Support Portals", color: "#4735fd", bg: "#e9e7ff", icon: "/images/customer-support.svg", x: 1083, y: 161, rotate: -9.39 },
  { title: "WhatsApp Bot", color: "#00cb00", bg: "#e8ffe8", icon: "/images/whatsapp.svg", x: 93, y: 450, rotate: -6.42 },
  { title: "Educational Websites", color: "#26be00", bg: "#ecffe7", icon: "/images/educational-websites.svg", x: 1092, y: 453, rotate: -7.33 },
  { title: "Websites", color: "#0ea5e9", bg: "#e6f7ff", icon: "/images/websites.svg", x: -6, y: 713, rotate: -9.22 },
  { title: "E-commerce", color: "#26be00", bg: "#ecffe7", icon: "/images/e-commerce.svg", x: 379, y: 762, rotate: -12.22 },
  { title: "Business Websites", color: "#4735fd", bg: "#e9e7ff", icon: "/images/business-websites.svg", x: 794, y: 793, rotate: -7.3 },
  { title: "Booking Platforms", color: "#f97316", bg: "#fff9f4", icon: "/images/booking-platforms.svg", x: 1223, y: 740, rotate: -9.32 },
];

function Card({ title, color, bg, icon, style }: UseCase & { style?: React.CSSProperties }) {
  return (
    <div
      className="flex w-[288px] flex-col gap-[10px] rounded-[18px] border-[0.5px] border-[#0000003d] bg-white p-5 shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
      style={style}
    >
      <span
        className="flex h-[54px] w-[54px] items-center justify-center rounded-full"
        style={{ background: bg }}
      >
        {icon ? (
          <Image src={icon} alt="" width={28} height={28} className="h-7 w-7" />
        ) : (
          <span className="h-[22px] w-[22px] rounded-md" style={{ background: color }} />
        )}
      </span>
      <div className="flex flex-col gap-3">
        <p className="text-lg leading-none text-black">{title}</p>
        <p className="text-sm leading-none text-[#00000099]">Courses, Exams, Enrollment etc.</p>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <>
      <div className="flex flex-col gap-6">
        <h2 className="text-4xl font-normal leading-none lg:text-[60px]">
          Ask Anything<span className="font-medium">.</span> <br />
          Know <span className="font-extrabold">Everything</span>
          <span className="font-medium">.</span>
        </h2>
        <p className="text-lg leading-[22px]">
          Get instant, accurate answers from your documents with <br className="hidden lg:block" />
          AI-powered intelligence.
        </p>
      </div>
      <a href="#" className="inline-flex h-12 w-[196px] items-center justify-center rounded-full bg-black text-base font-medium text-white">
        Create Your Ai Agent
      </a>
    </>
  );
}

export default function UseCases() {
  return (
    <section className="bg-white">
      <ScrollProgress width={1440} height={1024} className="hidden lg:block">
        <div className="absolute left-[476px] top-[362px] z-40 flex w-[488px] flex-col items-center gap-10 text-center">
          <Heading />
        </div>
        {cases.map((c) => {
          // Card center moves PULL of the way toward the target.
          const dx = Math.round((TARGET_X - (c.x + CARD_W / 2)) * PULL);
          const dy = Math.round((TARGET_Y - (c.y + CARD_H / 2)) * PULL);
          return (
            <Card
              key={c.title}
              {...c}
              style={{
                position: "absolute",
                left: c.x,
                top: c.y,
                zIndex: 10,
                opacity: "clamp(0, calc((1 - var(--t)) * 3), 1)",
                transform: `translate(calc(var(--t) * ${dx}px), calc(var(--t) * ${dy}px)) rotate(${c.rotate}deg)`,
                transformOrigin: "top left",
              }}
            />
          );
        })}
        <Image
          src="/images/bot-image.svg"
          alt=""
          width={430}
          height={480}
          className="pointer-events-none absolute left-[480px] top-[690px] z-20 max-w-none"
          style={{ transform: "translateY(calc((1 - var(--b)) * 360px))" }}
        />
      </ScrollProgress>

      <div className="mx-auto max-w-[1280px] px-6 py-16 lg:hidden">
        <div className="mx-auto mb-10 flex max-w-[488px] flex-col items-center gap-10 text-center">
          <Heading />
        </div>
        <div className="grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c) => (
            <Card key={c.title} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}
