import portrait from "@/assets/1781259391158.jpg";

const stats = [
  { n: "152K", l: "LinkedIn community" },
  { n: "10,000+", l: "Brands trained" },
  { n: "57", l: "Countries reached" },
];

export function Hero() {
  return (
    <header id="top" className="relative overflow-hidden px-5 pt-32 pb-16 md:px-8 md:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute top-[-18rem] right-[-16rem] h-[46rem] w-[46rem] rounded-full opacity-40 hw-rays"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <span className="hw-eyebrow">No. 1 LinkedIn growth expert on the continent</span>
          <h1 className="mt-6 hw-shout text-[clamp(2.6rem,7.5vw,5.2rem)]">
            Turn your profile
            <br />
            into a <span className="text-coral">stage.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg text-ink-soft italic">
            I help personal and corporate brands dominate and monetise LinkedIn — profitable
            visibility, attraction and income, for professionals across 57 countries.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#program"
              className="rounded-full border-2 border-ink bg-marigold px-6 py-3 hw-grotesk text-sm font-bold transition-transform hover:-translate-y-1 hw-hard-shadow"
            >
              Join the 20-Day Program
            </a>
            <a
              href="#speaking"
              className="rounded-full border-2 border-ink px-6 py-3 hw-grotesk text-sm font-bold transition-colors hover:bg-ink hover:text-paper"
            >
              Book Haoma to Speak
            </a>
          </div>

          <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
            {stats.map((s) => (
              <div key={s.n}>
                <dt className="hw-shout text-2xl text-plum">{s.n}</dt>
                <dd className="hw-grotesk text-[0.7rem] font-semibold tracking-[0.14em] text-ink-soft uppercase">
                  {s.l}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-3 rotate-3 rounded-[1.4rem] border-2 border-ink bg-marigold" />
          <img
            src={portrait}
            alt="Haoma Worgwu, LinkedIn growth expert"
            className="relative w-full -rotate-1 rounded-[1.2rem] border-2 border-ink object-cover hw-hard-shadow"
            loading="eager"
          />
          <figcaption className="absolute -bottom-5 -left-4 rotate-[-4deg] rounded-full border-2 border-ink bg-plum px-4 py-2 hw-grotesk text-[0.7rem] font-bold tracking-[0.12em] text-marigold uppercase">
            Top 1% globally
          </figcaption>
        </figure>
      </div>
    </header>
  );
}
