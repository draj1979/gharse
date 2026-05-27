import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Providers } from "@/components/sections/Providers";
import { Cities } from "@/components/sections/Cities";
import { Testimonials } from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Problem />
        <HowItWorks />
        <Providers />
        <Cities />
        <Testimonials />
        {/* Sections to come: FAQ */}
      </main>
      <SiteFooter />
    </>
  );
}
