import Image from "next/image";

const links = ["Home", "Features", "About", "Contact"];

export default function Nav() {
  return (
    <header className="bg-white">
      <nav className="mx-auto flex h-[108px] max-w-[1440px] items-center justify-between px-6 lg:px-20">
        <a href="#home" className="flex items-center gap-3">
          <Image src="/images/bot-logo.svg" alt="" width={32} height={32} className="h-8 w-8" />
          <span className="text-2xl text-black">
            <span className="font-normal">Sayl</span>
            <span className="font-bold">bot</span>
            <span className="font-semibold text-primary">.</span>
          </span>
        </a>
        <ul className="hidden items-center gap-12 text-lg text-[#151515] md:flex">
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="hover:text-primary">
                {l}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#"
          className="flex h-[47.78px] w-[129.58px] items-center justify-center rounded-[52px] bg-[linear-gradient(283.04deg,#4735FD_-1.17%,#4735FD_95.04%)] text-base font-medium text-white shadow-[inset_-4px_-4px_8px_0_#135FD859,inset_4px_4px_8px_0_#AFE6FF80]"
        >
          Try for free
        </a>
      </nav>
    </header>
  );
}
