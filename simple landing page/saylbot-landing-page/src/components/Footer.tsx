import Image from "next/image";
import InView from "./InView";

// Hidden below the big SAYLBOT row's cropped bottom edge until the row is in view, then slides up.
const rise =
  "translate-y-[110%] transition-transform duration-700 ease-out group-data-[in-view=true]:translate-y-0 motion-reduce:translate-y-0 motion-reduce:transition-none";

const socials = [
  { name: "LinkedIn", icon: "/images/linkdin.svg" },
  { name: "X", icon: "/images/twitter.svg" },
  { name: "Instagram", icon: "/images/instagram.svg" },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative mt-16 overflow-x-clip bg-primary px-6 pt-0 md:px-6">
      <div className="relative mx-auto max-w-[1392px] pb-0">
        <div className="relative rounded-b-none bg-white px-6 py-[71px] md:px-[70px]">
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <div className="flex max-w-[410px] flex-col gap-6">
              <div className="flex items-center gap-4">
                <Image
                  src="/images/mascot.png"
                  alt=""
                  width={54}
                  height={54}
                  className="h-[54px] w-[54px] rounded-full"
                />
                <span className="text-[36px] leading-[100%] text-black">
                  <span className="font-normal">Sayl</span>
                  <span className="font-bold">bot</span>
                  <span className="font-semibold text-primary">.</span>
                </span>
              </div>
              <p className="text-lg">
                Let AI understand your business, answer customer questions, and
                create smarter conversations all from your website.
              </p>
            </div>
            <div className="flex w-36 flex-col gap-4">
              <p className="text-lg font-medium">Social media:</p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href="#"
                    className="relative flex h-10 w-10 items-center justify-center"
                    aria-label={s.name}
                  >
                    <span className="absolute inset-0 rounded-xl bg-white opacity-50 shadow-[10px_0_6px_-2.5px_#8585851A,2.29px_0_1.37px_-1.67px_#8585851A,0.6px_0_0.36px_-0.83px_#8585851A,1px_0_0_0_#FFFFFF]" />
                    <Image src={s.icon} alt="" width={24} height={24} className="relative h-6 w-6" />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <hr className="my-[70px] h-px border-0 bg-[linear-gradient(90deg,#FFFFFF_0%,#4735FD_50%,#FFFFFF_100%)]" />
          <p className="text-center font-light">© 2026 SAYLBOT. All rights reserved.</p>
        </div>
        {/* Each letter (and the bot "O") rises from below the cropped bottom edge, left to right, once in view. */}
        <InView className="mx-auto mt-[0.18em] flex h-[0.81em] max-w-[1328px] select-none items-start justify-center overflow-hidden text-[min(19.5vw,300px)] font-bold leading-none text-white/30">
          {[..."SAYLB", "bot", "T"].map((part, i) =>
            part === "bot" ? (
              <span
                key={part}
                className={`${rise} mt-[0.13em] inline-flex h-[0.68em] w-[0.68em] shrink-0 items-center justify-center self-start rounded-full bg-white`}
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <Image
                  src="/images/bot-image.svg"
                  alt=""
                  width={480}
                  height={480}
                  className="h-[85%] w-[85%] max-w-none"
                />
              </span>
            ) : (
              <span key={part} className={`${rise} inline-block`} style={{ transitionDelay: `${i * 70}ms` }}>
                {part}
              </span>
            ),
          )}
        </InView>
      </div>
    </footer>
  );
}
