import { createFileRoute } from "@tanstack/react-router";
import { useReveal } from "@/hooks/use-reveal";
import { SiteNav } from "@/components/home/site-nav";
import { Hero } from "@/components/home/hero";
import {
  TrustStrip,
  About,
  Pillars,
  Program,
  Books,
  Speaking,
  Hub,
  Testimonials,
  Newsletter,
  FinalCta,
} from "@/components/home/sections";
import { SiteFooter } from "@/components/home/site-footer";

const title = "Haoma Worgwu — Turn Your LinkedIn Profile Into a Stage";
const description =
  "Haoma Worgwu helps personal and corporate brands dominate and monetise LinkedIn — the 20-Day Growth Program, keynotes, books and the This Career Hustle newsletter.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();

  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteNav />
      <main>
        <Hero />
        <TrustStrip />
        <About />
        <Pillars />
        <Program />
        <Books />
        <Speaking />
        <Hub />
        <Testimonials />
        <Newsletter />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}
