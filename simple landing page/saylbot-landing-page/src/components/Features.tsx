import Image from "next/image";
import CustomizeCard from "./CustomizeCard";
import TrendLine from "./TrendLine";

const pages = [
  { path: "/pricing", done: true },
  { path: "/about", done: true },
  { path: "/faq", done: false },
];

// Connector curves, one per page row; they meet at x=300 level with the middle row (y=64) and share the straight
// run into the node, so the node, agent box and pill are centered on the rows.
const connectors = [
  "M0 18 C 160 18, 180 64, 300 64",
  "M0 64 H 300",
  "M0 110 C 160 110, 180 64, 300 64",
  "M300 64 H 389",
];

export default function Features() {
  return (
    <section id="features" className="bg-white py-[60px]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-6 lg:px-20">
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

        <div className="grid gap-6 lg:grid-cols-[845fr_411fr]">
          <div className="relative flex min-h-[384px] flex-col justify-between overflow-hidden rounded-2xl bg-primary p-6">
            <div className="flex h-[54px] w-full max-w-[410px] items-center justify-between gap-[10px] rounded-2xl border-t-[0.67px] border-t-[#FFFFFF52] bg-white pl-4 pr-[7px] text-[15px]">
              <span className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                yourwebsite.com
              </span>
              <span className="relative">
                <span className="block h-[37px] animate-button-press whitespace-nowrap rounded-[11px] bg-black px-4 py-2.5 text-sm leading-[17px] text-white">
                  Create agent
                </span>
                <Image
                  src="/images/mouse-image.svg"
                  alt=""
                  width={17}
                  height={18}
                  className="pointer-events-none absolute -bottom-3 -right-2 animate-cursor-click"
                />
              </span>
            </div>
            <div className="absolute left-6 top-[118px] flex w-[192px] flex-col gap-[10px]">
              {pages.map(({ path, done }) => (
                <span
                  key={path}
                  className={`flex h-9 items-center gap-2 rounded-[11px] px-3 text-[13px] font-medium ${done ? "bg-[#f5f4ff]" : "bg-white"}`}
                >
                  {done ? (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#dcfce7]">
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden>
                        <path d="M2.29 5.5 4.58 7.79 8.71 3.21" stroke="#15803D" strokeWidth="1.38" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  ) : (
                    <span className="flex h-5 w-5 items-center justify-center">
                      <span className="h-[6.19px] w-[6.19px] rounded-full bg-primary" />
                    </span>
                  )}
                  {path}
                  {!done && <span className="ml-auto text-[11px] font-medium leading-none text-primary">Scanning</span>}
                </span>
              ))}
            </div>

            {/* Dashed connectors from the page rows to the node in front of the agent. The node, agent box and pill
                are anchored to the right edge (Figma offsets in the 845-wide card), so the lines stretch to fit. */}
            <div className="absolute left-[216px] right-[236px] top-[118px] hidden h-32 lg:block">
              <svg className="h-full w-full" viewBox="0 0 393 128" preserveAspectRatio="none" fill="none" aria-hidden>
                {/* The dashes themselves march along each line toward the agent (one 4+5 dash period per 0.6s). */}
                {connectors.map((d) => (
                  <path
                    key={d}
                    d={d}
                    stroke="#FFFFFF66"
                    strokeWidth="1.5"
                    strokeDasharray="4 5"
                    vectorEffect="non-scaling-stroke"
                  >
                    <animate attributeName="stroke-dashoffset" from="0" to="-9" dur="0.6s" repeatCount="indefinite" />
                  </path>
                ))}
              </svg>
            </div>
            <span className="absolute right-[232px] top-[178px] hidden h-2 w-2 rounded-full bg-white lg:block" />

            <div className="absolute right-[102px] top-[130px] hidden h-[104px] w-[104px] items-center justify-center rounded-[30px] bg-white shadow-[0_0_0_10px_#FFFFFF1F,0_0_0_22px_#FFFFFF0F] lg:flex">
              <Image src="/images/bot-image.svg" alt="" width={44} height={44} />
            </div>
            <span className="absolute right-[101px] top-[270px] hidden items-center gap-2 whitespace-nowrap rounded-full border-[0.67px] border-white/10 bg-black px-3 py-[7px] text-[13px] font-normal text-white lg:flex">
              <span className="h-[7px] w-[7px] shrink-0 animate-pulse rounded-full bg-[#4ade80] shadow-[0_0_0_3px_#4ADE804D]" />
              <span className="leading-4">Agent ready</span>
            </span>

            <div className="text-white">
              <h3 className="text-2xl font-medium">From link to agent in minutes</h3>
              <p className="mt-1 max-w-[420px] text-[15px] leading-[23.25px] text-[#FFFFFF99]">
                Drop in your URL and SaylBot reads every page, then builds an
                agent that knows your business.
              </p>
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
            <span className="absolute left-6 top-6 z-10 flex w-max items-center gap-[7px] whitespace-nowrap rounded-lg bg-black px-3 py-1.5 text-xs text-white">
              <span className="h-[7px] w-[7px] animate-pulse rounded-full bg-[#16a34a]" />
              Online 24/7
            </span>
            <div className="absolute right-6 top-[75px] rounded-lg bg-black px-3.5 py-2.5 text-sm text-white">
              What&apos;s your refund policy?
            </div>
            <div className="absolute left-6 top-[139px] flex w-[309px] items-start gap-[10px]">
              <Image src="/images/animated-bot-logo.svg" alt="" width={30} height={30} className="h-[30px] w-[30px] shrink-0" />
              <div className="flex flex-col items-start gap-[10px] rounded-t-2xl rounded-br-2xl bg-[#f5f5f5] px-[14px] py-3">
                <p className="w-[219px] text-sm leading-[20.3px] text-black">
                  Full refunds are available within 30 days of purchase.
                </p>
                <span className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border-[0.67px] border-black bg-black px-[9px] py-1 text-xs leading-[17.4px] text-white">
                  <Image src="/images/file-icon.svg" alt="" width={12} height={12} className="h-3 w-3" />
                  /refund-policy
                </span>
              </div>
            </div>
            <div className="absolute left-6 top-[285px] flex w-[363px] max-w-[calc(100%-48px)] flex-col gap-1">
              <h3 className="text-xl font-medium leading-none tracking-[-0.2px] text-black">Answers from your content</h3>
              <p className="max-w-[317px] text-[15px] leading-[23.25px] text-[#00000099]">
                Every reply comes from your own pages, with the source attached.
              </p>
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
            {/* Blurred brand glow along the top edge. */}
            <div className="absolute inset-x-0 -top-4 h-[34px] bg-primary opacity-40 blur-2xl" />

            <div className="absolute left-6 top-6 w-[363px] max-w-[calc(100%-48px)] rounded-2xl bg-black p-[14px]">
              <div className="flex h-[23.33px] items-center gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-2 w-1.5 rounded-full bg-white" />
                ))}
                <span className="pl-1.5 text-[13px] leading-none text-white">index.html</span>
                <span className="ml-auto rounded-[7px] border-[0.67px] border-[#FFFFFF2E] px-[9px] py-1 text-xs leading-[15px] text-white">
                  Copy
                </span>
              </div>
              <div className="pt-2.5 text-[12.5px] leading-[20.63px]">
                <div className="text-[#a79bff]">&lt;script</div>
                <div className="pl-2.5">
                  <span className="text-[#7dd3fc]">src</span>
                  <span className="text-white">=</span>
                  <span className="text-[#fde68a]">&quot;saylbot.js&quot;</span>
                </div>
                <div className="pl-2.5">
                  <span className="text-[#7dd3fc]">data-agent</span>
                  <span className="text-white">=</span>
                  <span className="text-[#fde68a]">&quot;your-site&quot;</span>
                  <span className="text-[#a79bff]">&gt;</span>
                </div>
                <div className="text-[#a79bff]">&lt;/script&gt;</div>
              </div>
            </div>

            {/* The widget as it appears on the visitor's site. */}
            <div className="absolute left-6 top-[184px] flex h-[74px] w-[363px] max-w-[calc(100%-48px)] items-center justify-between rounded-xl border border-[#f5f5f5] bg-[#f5f5f5] p-3">
              {/* Skeleton lines with a loading pulse, staggered so they pulse one after another. */}
              <div className="flex flex-col gap-[7px]">
                {[138, 211, 102].map((w, i) => (
                  <span
                    key={w}
                    className="h-[7px] animate-pulse rounded-full bg-[#0000001A]"
                    style={{ width: w, animationDelay: `${i * 0.2}s` }}
                  />
                ))}
              </div>
              <span className="mr-1.5 flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-primary shadow-[0_0_0_6px_#4735FD26]">
                <Image src="/images/bot-image.svg" alt="" width={20} height={20} className="h-5 w-5 rotate-[4.83deg]" />
              </span>
            </div>

            <div className="absolute inset-x-0 top-[273px] bottom-0 bg-white">
              <div className="absolute left-6 top-3 flex w-[363px] max-w-[calc(100%-48px)] flex-col gap-1">
                <h3 className="text-xl font-medium leading-none tracking-[-0.2px] text-black">Add it with one line</h3>
                <p className="max-w-[317px] text-[15px] leading-[23.25px] text-[#00000099]">
                  Paste one script tag and the chat widget goes live on your site.
                </p>
              </div>
            </div>
          </div>

          <CustomizeCard />

          <div className="relative min-h-[384px] overflow-hidden rounded-2xl bg-primary md:col-span-2 lg:col-span-1">
            <TrendLine />

            <div className="absolute left-6 top-6 flex w-[122px] flex-col gap-0.5 rounded-[14px] bg-white px-[14px] py-3">
              <p className="whitespace-nowrap text-xs leading-[14px] text-[#00000099]">Resolved by AI</p>
              <p className="flex items-start gap-1.5">
                <span className="text-[26px] font-bold leading-none tracking-[-0.52px]">92%</span>
                <span className="mt-[2px] text-xs font-semibold leading-none text-[#00a53e]">+8%</span>
              </p>
            </div>
            <div className="absolute left-6 top-[179px] flex max-w-[224px] flex-col gap-0.5 rounded-[10px] bg-white px-3 py-2.5">
              <p className="text-[11px] font-medium leading-none">Top question</p>
              <p className="whitespace-nowrap text-[13px] leading-4 text-[#00000099]">Do you deliver to Karachi?</p>
            </div>

            <div className="absolute left-6 top-[285px] flex w-[362px] max-w-[calc(100%-48px)] flex-col gap-1">
              <h3 className="text-xl font-normal leading-none tracking-[-0.2px] text-white">Know what visitors ask</h3>
              <p className="max-w-[317px] text-[15px] leading-[23.25px] text-[#FFFFFF99]">
                See every conversation, top questions and how many the agent resolved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
