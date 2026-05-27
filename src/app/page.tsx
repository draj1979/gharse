import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/sections/Hero";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        {/* Sections to come: Problem, How It Works, Providers, Cities, Testimonials, FAQ */}
      </main>
      <SiteFooter />
    </>
  );
}
