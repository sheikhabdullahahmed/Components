import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-10 px-6 pt-10 text-center">
        <div className="flex max-w-[736px] flex-col items-center gap-[30px]">
          <Image src="/images/animated-bot-logo.svg" alt="" width={60} height={60} priority />
          <div className="flex flex-col gap-6">
            <h1 className="text-5xl font-semibold leading-[1] text-black md:text-[80px] md:leading-[80px]">
              Your Business is <br />
              now, <span className="font-[family-name:var(--font-fraunces)] font-normal italic text-primary">
                Smarter.
              </span>
            </h1>
            <p className="text-lg">
              Let AI understand your business, answer customer questions, and
              create smarter conversations all from your website.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="#"
            className="rounded-full bg-black px-[18px] py-3 text-lg text-white"
          >
            Create Your AI Agent
          </a>
          <a href="#features" className="rounded-full px-[18px] py-3 text-lg">
            Explore Demo
          </a>
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-[1440px] px-6 lg:px-20">
        <Image
          src="/images/hero.png"
          alt="Saylbot dashboard preview"
          width={1280}
          height={687}
          priority
          className="w-full rounded-3xl"
        />
        <div className="absolute bottom-6 right-10 hidden h-[84px] w-[84px] items-center justify-center rounded-full bg-black lg:right-[108px] lg:flex">
          <div className="flex h-[60px] w-[60px] items-center justify-center rounded-full bg-white">
            <Image
              src="/images/avatar.png"
              alt=""
              width={42}
              height={42}
              className="h-[42px] w-[42px] rounded-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
