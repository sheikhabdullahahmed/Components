import Image from "next/image";
import ScaledCanvas from "./ScaledCanvas";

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
  { title: "Customer Support Portals", color: "#4735fd", bg: "#e9e7ff", x: 1083, y: 161, rotate: -9.39 },
  { title: "WhatsApp Bot", color: "#00cb00", bg: "#e8ffe8", icon: "/images/whatsapp.svg", x: 93, y: 450, rotate: -6.42 },
  { title: "Educational Websites", color: "#26be00", bg: "#ecffe7", x: 1092, y: 453, rotate: -7.33 },
  { title: "Websites", color: "#0ea5e9", bg: "#e6f7ff", x: -6, y: 713, rotate: -9.22 },
  { title: "E-commerce", color: "#26be00", bg: "#ecffe7", x: 379, y: 762, rotate: -12.22 },
  { title: "Business Websites", color: "#4735fd", bg: "#e9e7ff", x: 794, y: 793, rotate: -7.3 },
  { title: "Booking Platforms", color: "#f97316", bg: "#fff9f4", x: 1223, y: 740, rotate: -9.32 },
];

function Card({ title, color, bg, icon, style }: UseCase & { style?: React.CSSProperties }) {
  return (
    <div
      className="flex w-[288px] flex-col gap-3 rounded-[18px] border-[0.5px] border-[#0000003d] bg-white p-5 shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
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
        <h2 className="text-4xl leading-none lg:text-[60px]">
          Ask Anything. <br />
          <span className="font-medium">Know Everything.</span>
        </h2>
        <p className="text-lg">
          Get instant, accurate answers from your documents with <br className="hidden lg:block" />
          AI-powered intelligence.
        </p>
      </div>
      <a href="#" className="rounded-full bg-black px-[21px] py-3.5 text-base font-medium text-white">
        Create Your Ai Agent
      </a>
    </>
  );
}

export default function UseCases() {
  return (
    <section className="bg-white">
      <ScaledCanvas width={1440} height={1024} className="hidden lg:block">
        <div className="absolute left-[476px] top-[362px] flex w-[488px] flex-col items-center gap-10 text-center">
          <Heading />
        </div>
        {cases.map((c) => (
          <Card
            key={c.title}
            {...c}
            style={{
              position: "absolute",
              left: c.x,
              top: c.y,
              transform: `rotate(${c.rotate}deg)`,
              transformOrigin: "top left",
            }}
          />
        ))}
      </ScaledCanvas>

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
