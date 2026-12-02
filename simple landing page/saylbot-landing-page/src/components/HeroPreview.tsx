const bar = "rounded-full bg-white/10";

function SkeletonUI() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_95%,transparent_100%)] rounded-3xl bg-[#0a0a0a]"
    >
      <div className="absolute left-1/2 top-[2%] flex h-[7.5%] w-[36.6%] -translate-x-1/2 items-center justify-between rounded-full bg-white/5 px-[3%]">
        <div className="flex gap-[8%]">
          <div className={`${bar} h-2 w-12`} />
          <div className={`${bar} h-2 w-14`} />
        </div>
        <div className="h-5 w-5 rounded-md bg-white/10" />
        <div className="flex gap-[8%]">
          <div className={`${bar} h-2 w-8`} />
          <div className={`${bar} h-2 w-8`} />
        </div>
      </div>

      <div className="absolute left-1/2 top-[18%] flex -translate-x-1/2 -space-x-2">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="h-[clamp(20px,4.4vw,56px)] w-[clamp(20px,4.4vw,56px)] rounded-full bg-white/10" />
        ))}
      </div>

      <div className="absolute left-1/2 top-[30%] flex w-full -translate-x-1/2 flex-col items-center gap-[2.5%]">
        <div className={`${bar} h-[clamp(16px,3.5vw,44px)] w-[21%]`} />
        <div className={`${bar} h-[clamp(16px,3.5vw,44px)] w-[25%]`} />
      </div>

      <div className="absolute left-1/2 top-[47%] flex w-full -translate-x-1/2 flex-col items-center gap-2">
        <div className={`${bar} h-2 w-[28%]`} />
        <div className={`${bar} h-2 w-[26%]`} />
        <div className={`${bar} h-2 w-[14%]`} />
      </div>

      <div className="absolute left-1/2 top-[58%] h-[5.2%] w-[8.2%] -translate-x-1/2 rounded-lg bg-white/10" />

      <div className="absolute bottom-0 left-1/2 flex h-[25%] w-[49.5%] -translate-x-1/2 overflow-hidden rounded-t-3xl border border-b-0 border-white/10 bg-[#0e0e0e]">
        <div className="flex w-[19.5%] flex-col gap-3 border-r border-white/10 p-3">
          <div className="h-5 w-5 rounded-full bg-white/10" />
          <div className={`${bar} h-1.5 w-full`} />
          <div className={`${bar} h-1.5 w-3/4`} />
          <div className="h-8 rounded-lg bg-white/5" />
          <div className="h-8 rounded-lg bg-primary/20" />
        </div>
        <div className="flex flex-1 flex-col">
          <div className="flex h-[22%] items-center justify-end border-b border-white/10 px-4">
            <div className="h-4 w-14 rounded-full bg-primary/60" />
          </div>
          <div className="flex flex-col gap-3 p-[8%]">
            <div className="h-8 w-8 rounded-lg bg-white/10" />
            <div className={`${bar} h-3 w-1/3`} />
            <div className={`${bar} h-2 w-full`} />
            <div className={`${bar} h-2 w-4/5`} />
          </div>
        </div>
        <div className="flex w-[22%] flex-col gap-3 border-l border-white/10 p-3">
          <div className={`${bar} h-1.5 w-2/5`} />
          <div className={`${bar} h-1.5 w-3/5`} />
          <div className="h-8 rounded-lg bg-white/5" />
          <div className="h-6 rounded-lg bg-white/5" />
          <div className="h-6 rounded-lg bg-white/5" />
        </div>
      </div>
    </div>
  );
}

export default function HeroPreview() {
  return (
    <div role="img" aria-label="Saylbot dashboard preview" className="relative aspect-[1280/687] w-full">
      <SkeletonUI />
    </div>
  );
}
