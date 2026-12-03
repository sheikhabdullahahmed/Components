import Image from "next/image";

const logos = [
  { src: "/images/logo-1.png", w: 123, h: 40 },
  { src: "/images/logo-2.png", w: 132, h: 40 },
  { src: "/images/logo-3.png", w: 155, h: 40 },
  { src: "/images/logo-4.png", w: 131, h: 27 },
  { src: "/images/logo-5.png", w: 161, h: 26 },
  { src: "/images/stl.svg", w: 89, h: 28 },
  { src: "/images/logo-saylani.png", w: 168, h: 42 },
  { src: "/images/logo-2.png", w: 133, h: 40 },
];

export default function Brands() {
  return (
    <section className="bg-white py-[60px]">
      <div className="mx-auto flex max-w-[714px] flex-col gap-6 px-6 text-center md:max-w-[666px] md:px-0">
        <h2 className="text-4xl font-normal leading-none md:whitespace-nowrap md:text-[60px]">
          Powering Conversations <br />
          Across <span className="font-extrabold">Brands</span>
          <span className="font-medium">.</span>
        </h2>
        <p className="text-lg">
          See who&apos;s using SAYLBOT to transform customer interactions.
        </p>
      </div>
      <div className="mx-auto mt-10 grid max-w-[1440px] grid-cols-2 md:grid-cols-4">
        {logos.map((logo, i) => (
          <div
            key={i}
            className="group flex h-[115px] items-center justify-center border border-[#f0eeff]"
          >
            {/* Exact Figma box per logo; `object-cover` crops the empty margin in logo-1.png like Figma's fill does. */}
            <Image
              src={logo.src}
              alt=""
              width={logo.w}
              height={logo.h}
              className="object-cover opacity-40 transition-opacity duration-300 group-hover:opacity-100"
              style={{ width: logo.w, height: logo.h }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
