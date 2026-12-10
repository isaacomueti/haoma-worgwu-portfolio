import aboutImg from "@/assets/images_45.jpg";
import programImg from "@/assets/images_44.jpg";
import stage1 from "@/assets/1757322311712.jpg";
import stage2 from "@/assets/haoma-worgwu.jpg";
import hubImg from "@/assets/images_46.jpg";
import letterImg from "@/assets/images_43.jpg";

const MORNING_STAR =
  "https://files.selar.co/product-images/2023/products/HaomaWorgwu/morning-star-discover-you-selar.co-646c9475a9349.jpg";
const LOVE_LETTERS =
  "https://files.selar.co/product-images/2023/products/HaomaWorgwu/this-career-hustle-my-50--selar.co-63dc1ca8987e2.png";
const TEN_THINGS =
  "https://files.selar.co/product-images/2022/products/HaomaWorgwu/10-things-i-wish-i-knew-b-selar.co-62fb93abde23d.png";

export function TrustStrip() {
  const stamps = ["Forbes BLK", "Favikon", "BusinessDay", "The Guardian", "BellaNaija"];
  return (
    <div className="border-y-2 border-ink bg-plum py-4">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5">
        <span className="hw-grotesk text-[0.68rem] font-bold tracking-[0.2em] text-marigold uppercase">
          As seen in
        </span>
        {stamps.map((s) => (
          <span key={s} className="hw-shout text-base text-paper/90">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[0.9fr_1.1fr]">
        <figure className="hw-reveal relative mx-auto w-full max-w-xs -rotate-2">
          <div className="rounded-sm border-2 border-ink bg-paper-2 p-3 pb-12 hw-hard-shadow">
            <img
              src={aboutImg}
              alt="Portrait of Haoma Worgwu"
              className="w-full object-cover"
              loading="lazy"
            />
          </div>
          <figcaption className="absolute right-6 bottom-4 hw-grotesk text-[0.7rem] font-semibold tracking-[0.1em] text-ink-soft uppercase">
            Off stage
          </figcaption>
          <div className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full border-2 border-ink bg-coral" />
        </figure>

        <div className="hw-reveal">
          <span className="hw-eyebrow">Who&rsquo;s behind the crown</span>
          <p className="mt-5 hw-shout text-[clamp(1.8rem,4vw,3rem)] text-plum">
            Visibility isn&rsquo;t luck. It&rsquo;s a system.
          </p>
          <p className="mt-6 text-ink-soft">
            Haoma Worgwu is a digital brand strategist and one of the most recognised LinkedIn
            voices to come out of Nigeria. Through her programs, writing and speaking, she&rsquo;s
            helped thousands of professionals find what makes them unmissable — and turn it into
            opportunity and income. She&rsquo;s the founder of <strong>Envisage Hub</strong> and
            author of <em>Morning Star</em> and <em>This Career Hustle</em>.
          </p>
        </div>
      </div>
    </section>
  );
}

const pillars = [
  {
    tag: "Sp",
    title: "Speak",
    body: "Keynotes, panels and workshops on personal branding, LinkedIn growth and career visibility.",
  },
  {
    tag: "Co",
    title: "Coach",
    body: "The 20-Day LinkedIn Growth, Visibility & Monetisation Program — cohort-based, results-driven.",
  },
  {
    tag: "Wr",
    title: "Write",
    body: "Books and a weekly newsletter, This Career Hustle, read by thousands of professionals.",
  },
];

export function Pillars() {
  return (
    <section className="px-5 pb-8 md:px-8">
      <div className="mx-auto max-w-6xl">
        <span className="hw-eyebrow hw-reveal">Three ways we work together</span>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <article
              key={p.title}
              className="hw-reveal rounded-2xl border-2 border-ink bg-paper-2 p-7 transition-transform hover:-translate-y-1.5 hw-hard-shadow"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-marigold hw-grotesk text-sm font-bold">
                {p.tag}
              </span>
              <h3 className="mt-5 hw-shout text-2xl">{p.title}</h3>
              <p className="mt-3 text-[0.98rem] text-ink-soft">{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const days = [
  { d: "Day 1", t: "Profile audit" },
  { d: "Day 7", t: "Content engine" },
  { d: "Day 14", t: "Outreach & network" },
  { d: "Day 20", t: "Monetise & certify" },
];

export function Program() {
  return (
    <section id="program" className="mt-20 border-y-2 border-ink bg-plum px-5 py-24 text-paper md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="hw-reveal">
          <span className="hw-eyebrow text-marigold">The flagship program — cohort 19 enrolling</span>
          <h2 className="mt-5 hw-shout text-[clamp(2rem,4.6vw,3.4rem)]">
            20 days to a LinkedIn profile that pays you back.
          </h2>
          <p className="mt-5 max-w-xl text-paper/80">
            Live coaching, content systems and a private community — for professionals ready to stop
            scrolling LinkedIn and start owning it.
          </p>

          <ol className="mt-10 grid gap-4 sm:grid-cols-2">
            {days.map((x, i) => (
              <li key={x.d} className="flex items-start gap-3 border-t border-paper/25 pt-4">
                <span className="hw-shout text-xl text-marigold">0{i + 1}</span>
                <span>
                  <span className="block hw-grotesk text-[0.72rem] font-bold tracking-[0.14em] text-marigold uppercase">
                    {x.d}
                  </span>
                  <span className="text-[0.98rem] text-paper/85">{x.t}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <a
              href="https://haomaworgwu.selar.com/"
              target="_blank"
              rel="noopener"
              className="rounded-full border-2 border-paper bg-marigold px-6 py-3 hw-grotesk text-sm font-bold text-ink transition-transform hover:-translate-y-1"
            >
              Apply for Cohort 19
            </a>
            <span className="hw-grotesk text-[0.78rem] text-paper/70">
              10,000+ brands trained across 57 countries
            </span>
          </div>
        </div>

        <figure className="hw-reveal relative mx-auto w-full max-w-xs rotate-2">
          <img
            src={programImg}
            alt="Haoma Worgwu coaching portrait"
            className="w-full rounded-2xl border-2 border-paper object-cover"
            loading="lazy"
          />
          <figcaption className="absolute -bottom-4 -left-4 -rotate-3 rounded-full border-2 border-ink bg-paper px-4 py-2 hw-grotesk text-[0.7rem] font-bold tracking-[0.1em] text-ink uppercase">
            Cohort 19
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

const books = [
  {
    cover: MORNING_STAR,
    title: "Morning Star",
    body: "Discover your uniqueness, shine your light, and stand out in a noisy world.",
    href: "https://haomaworgwu.selar.com/",
    cta: "Buy the book",
    sticker: "Must read",
  },
  {
    cover: LOVE_LETTERS,
    title: "This Career Hustle — My 50 Love Letters",
    body: "Fifty weekly newsletter letters collected into one book, written to carry people from career hustle to career flow. Every profit funds Haoma's community giving.",
    href: "https://haomaworgwu.selar.com/nj4m?currency=XOF",
    cta: "Buy now",
    sticker: null,
  },
  {
    cover: TEN_THINGS,
    title: "10 Things I Wish I Knew Before Showing Up on LinkedIn",
    body: "The lessons Haoma wishes someone had handed her before her first post.",
    href: "https://haomaworgwu.selar.com/nqhx",
    cta: "Buy the book",
    sticker: null,
  },
];

export function Books() {
  return (
    <section id="books" className="px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <span className="hw-eyebrow hw-reveal">Read the books</span>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {books.map((b) => (
            <article key={b.title} className="hw-reveal relative">
              {b.sticker && (
                <span className="absolute -top-3 -right-3 z-10 rotate-6 rounded-full border-2 border-ink bg-coral px-3 py-2 hw-grotesk text-[0.62rem] font-bold tracking-[0.1em] text-paper uppercase">
                  {b.sticker}
                </span>
              )}
              <img
                src={b.cover}
                alt={`${b.title} book cover`}
                className="aspect-[3/4] w-full rounded-lg border-2 border-ink object-cover hw-hard-shadow"
                loading="lazy"
              />
              <h3 className="mt-5 hw-shout text-xl">{b.title}</h3>
              <p className="mt-2 text-[0.95rem] text-ink-soft">{b.body}</p>
              <a
                href={b.href}
                target="_blank"
                rel="noopener"
                className="mt-4 inline-block rounded-full border-2 border-ink px-5 py-2.5 hw-grotesk text-[0.8rem] font-bold transition-colors hover:bg-ink hover:text-paper"
              >
                {b.cta}
              </a>
            </article>
          ))}

        </div>

        <p className="mt-12 text-center hw-grotesk text-[0.85rem] text-ink-soft">
          More from the{" "}
          <a
            href="https://www.instagram.com/haomaworgwusbooks/"
            target="_blank"
            rel="noopener"
            className="underline"
          >
            Books By Haoma
          </a>{" "}
          shelf on Instagram.
        </p>
      </div>
    </section>
  );
}

export function Speaking() {
  const words = "ADVANCE 2024 ✦ THE LIGHT CONFERENCE ✦ LINKEDIN NIGERIA ✦ 25UNDER25 AWARDS ✦ BELLANAIJA ✦ ";
  return (
    <section id="speaking" className="border-y-2 border-ink bg-paper-2 py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <span className="hw-eyebrow hw-reveal">On stage</span>
        <h2 className="mt-4 hw-shout text-[clamp(1.8rem,3.6vw,2.8rem)] hw-reveal">
          Booked for boardrooms, cohorts and conference stages.
        </h2>
      </div>

      <div className="my-12 overflow-hidden border-y-2 border-ink bg-magenta py-3">
        <div className="hw-marquee hw-shout text-lg text-paper">
          <span>{words}</span>
          <span>{words}</span>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-8 px-5 md:grid-cols-2 md:px-8">
        <figure className="hw-reveal -rotate-1">
          <img
            src={stage1}
            alt="Haoma Worgwu speaking at The Light Conference 2025"
            className="w-full rounded-2xl border-2 border-ink object-cover hw-hard-shadow"
            loading="lazy"
          />
          <figcaption className="mt-3 hw-grotesk text-[0.75rem] font-semibold tracking-[0.1em] text-ink-soft uppercase">
            Keynote — The Light Conference &rsquo;25
          </figcaption>
        </figure>
        <figure className="hw-reveal rotate-1">
          <img
            src={stage2}
            alt="Haoma Worgwu addressing a conference audience"
            className="w-full rounded-2xl border-2 border-ink object-cover hw-hard-shadow"
            loading="lazy"
          />
          <figcaption className="mt-3 hw-grotesk text-[0.75rem] font-semibold tracking-[0.1em] text-ink-soft uppercase">
            Fireside — Career &amp; visibility panel
          </figcaption>
        </figure>
      </div>

      <div className="mt-12 text-center">
        <a
          href="https://ng.linkedin.com/in/connectwithhaomaworgwu"
          target="_blank"
          rel="noopener"
          className="inline-block rounded-full border-2 border-ink bg-marigold px-6 py-3 hw-grotesk text-sm font-bold transition-transform hover:-translate-y-1 hw-hard-shadow"
        >
          Book Haoma to speak
        </a>
      </div>
    </section>
  );
}

export function Hub() {
  return (
    <section id="hub" className="px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <div className="hw-reveal">
          <span className="hw-eyebrow">Founder, Envisage Hub</span>
          <h2 className="mt-5 hw-shout text-[clamp(1.8rem,3.8vw,2.9rem)]">
            Connecting young African professionals to what&rsquo;s next.
          </h2>
          <p className="mt-5 text-ink-soft">
            Envisage Hub is Haoma&rsquo;s career-development initiative — linking students and early
            professionals across Africa to regional and global opportunity through programs,
            mentorship and events.
          </p>
          <a
            href="https://ng.linkedin.com/in/connectwithhaomaworgwu"
            target="_blank"
            rel="noopener"
            className="mt-7 inline-block rounded-full border-2 border-ink px-5 py-2.5 hw-grotesk text-[0.8rem] font-bold transition-colors hover:bg-ink hover:text-paper"
          >
            Explore Envisage Hub
          </a>
        </div>
        <figure className="hw-reveal relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-3 -rotate-2 rounded-2xl border-2 border-ink bg-magenta/25" />
          <img
            src={hubImg}
            alt="A young professional at an Envisage Hub gathering"
            className="relative w-full rotate-1 rounded-2xl border-2 border-ink object-cover"
            loading="lazy"
          />
        </figure>
      </div>
    </section>
  );
}

const notes = [
  {
    q: "I went from 400 to 12,000 followers and landed two paid speaking gigs in one quarter.",
    a: "Cohort 14 graduate",
  },
  {
    q: "Haoma made me finally understand what my profile was supposed to say about me.",
    a: "Corporate brand lead",
  },
  {
    q: "The content engine alone was worth it. I have never run out of things to post since.",
    a: "Product manager, Lagos",
  },
];

export function Testimonials() {
  return (
    <section className="border-y-2 border-ink bg-paper-2 px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <span className="hw-eyebrow hw-reveal">Results, not hype</span>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {notes.map((n, i) => (
            <blockquote
              key={n.a}
              className={`hw-reveal rounded-2xl border-2 border-ink bg-paper p-7 hw-hard-shadow ${
                i % 2 ? "md:rotate-1" : "md:-rotate-1"
              }`}
            >
              <p className="text-[1.05rem] italic">&ldquo;{n.q}&rdquo;</p>
              <footer className="mt-4 hw-grotesk text-[0.72rem] font-bold tracking-[0.12em] text-coral uppercase">
                {n.a}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  return (
    <section className="px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[0.8fr_1.2fr]">
        <figure className="hw-reveal mx-auto w-full max-w-[15rem] -rotate-2">
          <img
            src={letterImg}
            alt="Haoma Worgwu, author of the This Career Hustle newsletter"
            className="w-full rounded-2xl border-2 border-ink object-cover hw-hard-shadow"
            loading="lazy"
          />
        </figure>
        <div className="hw-reveal">
          <span className="hw-eyebrow">This Career Hustle</span>
          <h2 className="mt-4 hw-shout text-[clamp(1.8rem,3.6vw,2.8rem)]">
            A weekly letter on visibility &amp; growth.
          </h2>
          <p className="mt-4 text-ink-soft">
            Join thousands of professionals reading Haoma&rsquo;s take on branding, LinkedIn and
            career growth — every week, straight to your inbox.
          </p>
          <form
            className="mt-6 flex flex-wrap gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              window.open("https://haomaworgwu.selar.com/", "_blank", "noopener");
            }}
          >
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="you@work.com"
              className="min-w-[15rem] flex-1 rounded-full border-2 border-ink bg-paper px-5 py-3 hw-grotesk text-sm outline-none placeholder:text-ink-soft/60 focus:border-magenta"
            />
            <button
              type="submit"
              className="rounded-full border-2 border-ink bg-plum px-6 py-3 hw-grotesk text-sm font-bold text-paper transition-transform hover:-translate-y-1"
            >
              Send it to me
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="border-t-2 border-ink bg-plum-deep px-5 py-24 text-center text-paper md:px-8">
      <span className="hw-eyebrow text-marigold">Ready when you are</span>
      <h2 className="mx-auto mt-5 max-w-3xl hw-shout text-[clamp(2.2rem,6vw,4.4rem)]">
        Stop being overlooked.
      </h2>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <a
          href="#program"
          className="rounded-full border-2 border-paper bg-marigold px-6 py-3 hw-grotesk text-sm font-bold text-ink transition-transform hover:-translate-y-1"
        >
          Join the program
        </a>
        <a
          href="#speaking"
          className="rounded-full border-2 border-paper px-6 py-3 hw-grotesk text-sm font-bold transition-colors hover:bg-paper hover:text-ink"
        >
          Book a speaking slot
        </a>
      </div>
    </section>
  );
}
