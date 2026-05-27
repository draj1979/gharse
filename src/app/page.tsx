import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        {/* Foundation preview — sections will replace this. */}
        <section className="max-w-6xl mx-auto px-5 md:px-10 py-20 md:py-28">
          <p className="text-xs uppercase tracking-[0.22em] text-saffron mb-4">
            Foundation ready
          </p>
          <h1 className="font-display text-5xl md:text-7xl leading-[0.95] font-light text-ink max-w-3xl">
            Home-cooked meals,
            <br />
            <span className="italic text-saffron">delivered daily.</span>
          </h1>
          <p className="mt-7 text-lg text-ink-soft max-w-xl leading-relaxed">
            Fresh tiffins from home chefs in your neighbourhood. Sections coming
            up: hero · the problem · how it works · for chefs · cities ·
            testimonials · FAQ · footer.
          </p>

          {/* Palette swatches — confirm the brand wired correctly */}
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 max-w-3xl">
            {[
              { name: "cream", cls: "bg-cream border border-paper-border" },
              { name: "cream-deep", cls: "bg-cream-deep" },
              { name: "saffron", cls: "bg-saffron" },
              { name: "terracotta", cls: "bg-terracotta" },
              { name: "spice", cls: "bg-spice" },
              { name: "leaf", cls: "bg-leaf" },
              { name: "ink", cls: "bg-ink" },
            ].map((c) => (
              <div key={c.name} className="flex flex-col gap-1.5">
                <div className={`h-14 rounded-lg ${c.cls}`} />
                <span className="text-[11px] text-ink-soft font-mono">
                  {c.name}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
