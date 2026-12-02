import Image from "next/image";

function Heading({ title, text, light }: { title: string; text: string; light?: boolean }) {
  return (
    <div className={`flex flex-col gap-1 ${light ? "text-white" : "text-black"}`}>
      <h3 className="text-xl font-medium">{title}</h3>
      <p className="text-[15px]">{text}</p>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="bg-white py-[60px]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-6">
        <div className="mx-auto flex max-w-[666px] flex-col gap-6 text-center">
          <h2 className="text-4xl font-normal leading-none md:text-[60px]">
            Turn any website into a smart{" "}
            <span className="font-extrabold">AI Agent</span>
            <span className="font-medium">.</span>
          </h2>
          <p className="text-lg leading-[22px] text-[#00000099]">
            Paste your link. SaylBot learns your content and answers{" "}
            <br className="hidden md:block" />
            your visitors around the clock.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[845px_1fr]">
          <div className="relative flex min-h-[384px] flex-col justify-between overflow-hidden rounded-2xl bg-primary p-6">
            <div className="flex w-full max-w-[410px] items-center justify-between rounded-lg bg-white p-[9px] pl-[17px] text-[15px]">
              <span>yourwebsite.com</span>
              <span className="rounded bg-black px-4 py-2.5 text-sm text-white">
                Create agent
              </span>
            </div>
            <div className="my-6 flex flex-col gap-2.5">
              {["/pricing", "/about", "/faq"].map((p) => (
                <span
                  key={p}
                  className="w-[192px] rounded-lg bg-white px-3 py-2 text-[13px] font-medium"
                >
                  {p}
                </span>
              ))}
            </div>
            <div className="text-white">
              <h3 className="text-2xl font-medium">From link to agent in minutes</h3>
              <p className="mt-1 max-w-[420px] text-[15px]">
                Drop in your URL and SaylBot reads every page, then builds an
                agent that knows your business.
              </p>
            </div>
            <span className="absolute bottom-24 right-8 flex items-center gap-2 rounded-lg bg-black px-3 py-1.5 text-[13px] text-white">
              <span className="h-[7px] w-[7px] animate-pulse rounded-full bg-[#4ade80]" />
              Agent ready
            </span>
          </div>

          <div className="relative min-h-[384px] overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_#eee]">
            <Image
              src="/images/card-bg.png"
              alt=""
              width={411}
              height={259}
              className="h-[259px] w-full object-cover"
            />
            <div className="absolute inset-x-0 top-0 h-6 bg-primary" />
            <span className="absolute left-6 top-6 z-10 flex w-max items-center gap-[7px] whitespace-nowrap rounded-lg bg-black px-3 py-1.5 text-xs text-white">
              <span className="h-[7px] w-[7px] animate-pulse rounded-full bg-[#16a34a]" />
              Online 24/7
            </span>
            <div className="absolute right-6 top-[75px] rounded-lg bg-black px-3.5 py-2.5 text-sm text-white">
              What&apos;s your refund policy?
            </div>
            <div className="absolute inset-x-6 bottom-6 bg-white">
              <Heading
                title="Answers from your content"
                text="Every reply comes from your own pages, with the source attached."
              />
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="relative min-h-[384px] overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_#eee]">
            <Image
              src="/images/card-bg-2.png"
              alt=""
              width={852}
              height={404}
              className="absolute -left-14 -top-2 max-w-none"
            />
            <div className="absolute inset-x-0 top-0 h-[34px] bg-primary" />
            <div className="absolute inset-x-6 top-6 rounded-lg bg-black p-3.5">
              <p className="text-[11px] text-white">● ● ● &nbsp;index.html</p>
              <pre className="mt-3 font-mono text-[12.5px] leading-snug text-[#a79bff]">
                {`<script\n  src="saylbot.js"\n  data-agent="your-site">\n</script>`}
              </pre>
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-white p-6">
              <Heading
                title="Add it with one line"
                text="Paste one script tag and the chat widget goes live on your site."
              />
            </div>
          </div>

          <div className="relative min-h-[384px] overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_#eee]">
            <Image
              src="/images/card-bg.png"
              alt=""
              width={411}
              height={259}
              className="h-[259px] w-full object-cover"
            />
            <div className="absolute inset-x-0 top-0 h-[34px] bg-primary" />
            <div className="absolute inset-x-10 top-6 flex flex-col gap-3 rounded-lg bg-white p-4 text-xs font-medium text-[#5b5573]">
              <div className="flex items-center justify-between">
                Theme
                <span className="flex gap-2">
                  {["#4735fd", "#0ea5e9", "#10b981", "#f97316", "#17112e"].map((c) => (
                    <span key={c} className="h-[22px] w-[22px] rounded-full" style={{ background: c }} />
                  ))}
                </span>
              </div>
              <div className="flex items-center justify-between">
                Position
                <span className="rounded-md border border-[#eee] p-[3px]">
                  <span className="px-3 py-1.5">Left</span>
                  <span className="rounded bg-primary px-3 py-1.5 text-white">Right</span>
                </span>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-white p-6">
              <Heading
                title="Make it yours"
                text="Match your brand color, avatar and placement in a few clicks."
              />
            </div>
          </div>

          <div className="relative min-h-[384px] overflow-hidden rounded-2xl bg-primary p-6 md:col-span-2 lg:col-span-1">
            <div className="w-[122px] rounded-lg bg-white p-3.5">
              <p className="text-xs">Resolved by AI</p>
              <p className="text-[26px] font-bold">
                92% <span className="text-xs font-semibold text-[#00a53e]">+8%</span>
              </p>
            </div>
            <div className="mt-16 w-[182px] rounded-[10px] bg-white p-3">
              <p className="text-[11px] font-medium">Top question</p>
              <p className="text-[13px]">Do you deliver to Lahore?</p>
            </div>
            <div className="absolute inset-x-6 bottom-6">
              <Heading
                light
                title="Know what visitors ask"
                text="See every conversation, top questions and how many the agent resolved."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
