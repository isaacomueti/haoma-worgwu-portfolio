import logo from "@/assets/hw_logo_transparent.png";

export function SiteFooter() {
  return (
    <footer className="bg-plum-deep px-5 pb-12 text-paper md:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 border-t border-paper/20 pt-12 md:grid-cols-3">
        <div>
          <img
            src={logo}
            alt="Haoma Worgwu"
            className="h-12 w-auto rounded-md bg-paper px-3 py-2"
            loading="lazy"
          />

          <p className="mt-4 max-w-xs text-sm text-paper/70">
            LinkedIn growth, personal branding and visibility for people who refuse to be
            overlooked.
          </p>
        </div>

        <nav className="hw-grotesk text-sm">
          <p className="text-[0.7rem] font-bold tracking-[0.16em] text-marigold uppercase">
            Explore
          </p>
          <ul className="mt-3 space-y-2 text-paper/80">
            <li>
              <a href="#about" className="hover:text-marigold">
                About
              </a>
            </li>
            <li>
              <a href="#program" className="hover:text-marigold">
                20-Day Program
              </a>
            </li>
            <li>
              <a href="#books" className="hover:text-marigold">
                Books
              </a>
            </li>
            <li>
              <a href="#speaking" className="hover:text-marigold">
                Speaking
              </a>
            </li>
            <li>
              <a href="#hub" className="hover:text-marigold">
                Envisage Hub
              </a>
            </li>
          </ul>
        </nav>

        <div className="hw-grotesk text-sm">
          <p className="text-[0.7rem] font-bold tracking-[0.16em] text-marigold uppercase">
            Connect
          </p>
          <ul className="mt-3 space-y-2 text-paper/80">
            <li>
              <a
                href="https://ng.linkedin.com/in/connectwithhaomaworgwu"
                target="_blank"
                rel="noopener"
                className="hover:text-marigold"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/haomaworgwu/"
                target="_blank"
                rel="noopener"
                className="hover:text-marigold"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://haomaworgwu.selar.com/"
                target="_blank"
                rel="noopener"
                className="hover:text-marigold"
              >
                Store
              </a>
            </li>
            <li>
              <a
                href="https://www.bellanaija.com/2024/03/doing-life-with-haoma-worgwu/"
                target="_blank"
                rel="noopener"
                className="hover:text-marigold"
              >
                Press — BellaNaija
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-6xl hw-grotesk text-[0.72rem] tracking-[0.08em] text-paper/50">
        © {new Date().getFullYear()} Haoma Worgwu. All rights reserved.
      </p>
    </footer>
  );
}
