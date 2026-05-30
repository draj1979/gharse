import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-cream/70 border-b border-paper-border/60">
      <div className="max-w-6xl mx-auto px-5 md:px-10 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-ink text-cream flex items-center justify-center shadow-sm">
            <span className="font-display text-lg font-semibold leading-none translate-y-[1px]">
              g
            </span>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl tracking-tight text-ink">
              GharSe
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-ink-soft/70 mt-0.5">
              ghar se
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm text-ink-soft">
          <a href="#how" className="hover:text-ink transition">How it works</a>
          <a href="#providers" className="hover:text-ink transition">For chefs</a>
          <a href="#cities" className="hover:text-ink transition">Cities</a>
          <a href="#faq" className="hover:text-ink transition">FAQ</a>
          <Link
            href="/order"
            className="px-4 py-1.5 rounded-full text-sm bg-ink text-cream hover:bg-ink/90 transition"
          >
            Order now
          </Link>
        </nav>
      </div>
    </header>
  );
}
