import Image from "next/image";

const socials = ["in", "x", "f"];

export default function Footer() {
  return (
    <footer id="contact" className="relative mt-16 overflow-x-clip bg-primary px-6 pt-0 md:mt-[300px] md:px-6">
      <Image
        src="/images/bot-image.svg"
        alt=""
        width={480}
        height={480}
        className="pointer-events-none absolute -top-[297px] left-[29.6%] hidden max-w-none md:block"
      />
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
                <span className="text-4xl">Saylbot.</span>
              </div>
              <p className="text-lg">
                Let AI understand your business, answer customer questions, and
                create smarter conversations all from your website.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <p className="text-lg font-medium">Social media:</p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-black/10 text-sm font-semibold"
                    aria-label={s}
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <hr className="my-[70px] border-black/20" />
          <p className="font-light">© 2026 SAYLBOT. All rights reserved.</p>
        </div>
        <div className="relative flex items-center justify-center py-8">
          <span className="select-none text-[15vw] font-black leading-none tracking-tight text-white xl:text-[200px]">
            SAYLBOT
          </span>
        </div>
      </div>
    </footer>
  );
}
