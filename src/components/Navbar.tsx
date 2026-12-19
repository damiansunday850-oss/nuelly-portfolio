import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
  <header   className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#090D0C]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <Link
          href="/"
          className="text-2xl font-black tracking-[-0.07em]"
        >
          NUELLY<span className="text-[#00C896]">.</span>
        </Link>

        <div className="hidden items-center gap-7 xl:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm text-[#A5B3AC] transition-colors duration-300 hover:text-[#A5FFE3]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          className="group rounded-full border border-[#00C896]/50 px-5 py-2.5 text-sm font-medium text-[#A5FFE3] transition-all duration-300 hover:border-[#00C896] hover:bg-[#00C896] hover:text-[#090D0C]"
        >
          Let's Talk
          <span className="ml-2 inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
            ↗
          </span>
        </Link>
      </nav>

      <div className="flex gap-6 overflow-x-auto border-t border-white/[0.05] px-6 py-3 xl:hidden">
        {navigation.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="shrink-0 text-xs text-[#A5B3AC] transition-colors hover:text-[#A5FFE3]"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}