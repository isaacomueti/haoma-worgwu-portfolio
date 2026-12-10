import { useEffect, useState } from "react";
import logo from "@/assets/hw_logo_transparent.png";

const links = [
  { href: "#about", label: "About" },
  { href: "#program", label: "Program" },
  { href: "#books", label: "Books" },
  { href: "#speaking", label: "Speaking" },
  { href: "#hub", label: "Envisage Hub" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-4 px-5 transition-all duration-300 md:px-8 ${
        scrolled
          ? "border-b border-ink/10 bg-paper/90 py-3 backdrop-blur-md"
          : "border-b border-transparent py-5"
      }`}
    >
      <a href="#top" className="flex items-center gap-2">
        <img src={logo} alt="Haoma Worgwu" className="h-8 w-auto md:h-9" />
      </a>

      <div className="hidden items-center gap-7 hw-grotesk text-[0.84rem] font-semibold lg:flex">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="relative py-0.5 after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-coral after:transition-transform hover:after:scale-x-100"
          >
            {l.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <a
          href="https://www.instagram.com/haomaworgwu/"
          target="_blank"
          rel="noopener"
          aria-label="Haoma Worgwu on Instagram"
          className="hidden h-8 w-8 items-center justify-center rounded-full border border-ink hw-grotesk text-[0.65rem] font-bold transition-colors hover:bg-ink hover:text-paper sm:inline-flex"
        >
          IG
        </a>
        <a
          href="https://ng.linkedin.com/in/connectwithhaomaworgwu"
          target="_blank"
          rel="noopener"
          aria-label="Haoma Worgwu on LinkedIn"
          className="hidden h-8 w-8 items-center justify-center rounded-full border border-ink hw-grotesk text-[0.65rem] font-bold transition-colors hover:bg-ink hover:text-paper sm:inline-flex"
        >
          in
        </a>
        <a
          href="#program"
          className="rounded-full border border-plum bg-plum px-4 py-2.5 hw-grotesk text-[0.78rem] font-semibold text-paper transition-all hover:-translate-y-0.5 hover:border-magenta hover:bg-magenta"
        >
          Join the Program
        </a>
      </div>
    </nav>
  );
}
