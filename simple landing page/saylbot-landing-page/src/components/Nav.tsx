import Image from "next/image";

const links = ["Home", "Features", "About", "Contact"];

export default function Nav() {
  return (
    <header className="bg-white">
      <nav className="mx-auto flex h-[108px] max-w-[1440px] items-center justify-between px-6 lg:px-20">
        <a href="#home" className="flex items-center gap-3">
          <Image src="/images/bot-logo.svg" alt="" width={32} height={32} className="h-8 w-8" />
          <span className="text-2xl">Saylbot.</span>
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
          className="rounded-full bg-gradient-to-r from-primary to-[#8b7bff] px-6 py-3.5 text-base font-medium text-white"
        >
          Try for free
        </a>
      </nav>
    </header>
  );
}
