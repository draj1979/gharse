"use client";

import { motion } from "framer-motion";
import { Sparkles, MapPin, Flame, Clock, Star } from "lucide-react";
import Link from "next/link";

const easeOut = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative">
      <div className="max-w-6xl mx-auto px-5 md:px-10 pt-10 md:pt-20 pb-16 md:pb-24 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* ── Left: copy + CTAs ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs bg-cream-deep border border-paper-border text-ink-soft mb-7">
            <Sparkles size={12} className="text-saffron" />
            Now serving Bangalore · 200+ home chefs onboard
          </div>

          <h1 className="font-display text-[3rem] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[5.5rem] lg:leading-[0.98] font-light tracking-tight text-ink">
            Home-cooked meals,
            <br />
            <span className="italic text-saffron">delivered daily.</span>
          </h1>

          <p className="mt-7 text-lg md:text-xl leading-relaxed text-ink-soft max-w-xl">
            Skip the dabba scramble. Get fresh{" "}
            <span className="text-ink">ghar ka khana</span> from a home chef in
            your neighbourhood — Whitefield, Koramangala, HSR, Indiranagar.
            Choose a plan, eat, repeat.
          </p>

          {/* Primary CTA → live ordering app */}
          <div className="mt-9">
            <Link
              href="/order"
              className="inline-flex items-center gap-2 rounded-2xl bg-saffron px-6 py-3.5 text-base font-semibold text-cream shadow-sm transition hover:bg-saffron-deep"
            >
              Order now
              <span aria-hidden>→</span>
            </Link>
          </div>

          {/* App store CTAs */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              href="#download"
              aria-label="Download GharSe on the App Store"
              className="group inline-flex items-center gap-3 bg-ink text-cream pl-4 pr-5 py-3 rounded-2xl hover:bg-ink/90 transition shadow-sm"
            >
              <AppleGlyph className="w-6 h-6 -mt-0.5" />
              <span className="flex flex-col leading-tight text-left">
                <span className="text-[10px] uppercase tracking-[0.16em] opacity-70">
                  Download on the
                </span>
                <span className="text-base font-semibold">App Store</span>
              </span>
            </Link>

            <Link
              href="#download"
              aria-label="Get GharSe on Google Play"
              className="group inline-flex items-center gap-3 bg-ink text-cream pl-4 pr-5 py-3 rounded-2xl hover:bg-ink/90 transition shadow-sm"
            >
              <PlayGlyph className="w-6 h-6" />
              <span className="flex flex-col leading-tight text-left">
                <span className="text-[10px] uppercase tracking-[0.16em] opacity-70">
                  Get it on
                </span>
                <span className="text-base font-semibold">Google Play</span>
              </span>
            </Link>
          </div>

          {/* Trust bar */}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-soft">
            <span className="inline-flex items-center gap-1.5">
              <Star size={14} className="text-saffron fill-saffron" />
              4.8 from 1,400+ reviews
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} className="text-leaf" />
              95% on-time delivery
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Flame size={14} className="text-terracotta" />
              Packed within 45 min of cooking
            </span>
          </div>
        </motion.div>

        {/* ── Right: today's tiffin card ─────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: easeOut }}
          className="lg:col-span-5"
        >
          <TodaysTiffinCard />
        </motion.div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   Today's tiffin card — styled like a handwritten paper note.
   Pure markup/CSS so we don't need an image asset.
   ──────────────────────────────────────────────────────────── */

function TodaysTiffinCard() {
  return (
    <div className="relative">
      {/* Drop shadow card */}
      <div className="relative bg-card border border-paper-border rounded-3xl p-6 md:p-7 shadow-[0_30px_60px_-20px_oklch(0.232_0.010_67_/_0.22)]">
        {/* Header: chef + status */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-saffron/15 border border-saffron/30 flex items-center justify-center font-display text-lg text-saffron-deep">
              A
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-ink">
                Anjali Hegde
              </div>
              <div className="text-xs text-ink-soft inline-flex items-center gap-1 mt-0.5">
                <MapPin size={11} />
                Indiranagar · 1.4 km away
              </div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-medium px-2 py-1 rounded-full bg-terracotta/10 text-terracotta-deep border border-terracotta/30">
            <Flame size={10} />
            Hot · 12:42 pm
          </span>
        </div>

        {/* Divider */}
        <div className="h-px bg-paper-border my-5" />

        {/* Today label */}
        <div className="flex items-baseline justify-between mb-4">
          <span className="text-[11px] uppercase tracking-[0.22em] text-saffron-deep">
            Today's tiffin
          </span>
          <span className="text-xs text-ink-soft">Mon, 27 May</span>
        </div>

        {/* Menu items */}
        <ul className="space-y-2.5">
          {[
            { hi: "दाल मखनी", en: "Dal makhani", note: "slow-cooked overnight" },
            { hi: "भिंडी सब्ज़ी", en: "Bhindi sabzi", note: "with onions, no garlic" },
            { hi: "तवा रोटी", en: "Tawa roti", note: "4 pieces · fresh off the chulha" },
            { hi: "जीरा राइस", en: "Jeera rice", note: "" },
            { hi: "बूंदी रायता", en: "Boondi raita", note: "" },
            { hi: "गुलाब जामुन", en: "Gulab jamun", note: "Monday special ✨" },
          ].map((item) => (
            <li key={item.en} className="flex items-baseline gap-3">
              <span className="font-display text-base text-saffron-deep min-w-[5.5rem] shrink-0">
                {item.hi}
              </span>
              <span className="text-[15px] text-ink flex-1">
                {item.en}
                {item.note && (
                  <span className="text-xs text-ink-soft ml-1.5">
                    · {item.note}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>

        {/* Footer: delivery info */}
        <div className="mt-6 pt-5 border-t border-paper-border flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-ink-soft">
            <Clock size={14} />
            Arrives by{" "}
            <span className="text-ink font-medium">1:15 pm</span>
          </div>
          <span className="text-[10px] uppercase tracking-wider font-medium px-2.5 py-1 rounded-full bg-leaf/15 text-leaf border border-leaf/30">
            On the way
          </span>
        </div>
      </div>

      {/* Decorative stamps behind the card */}
      <div
        aria-hidden
        className="absolute -top-3 -right-3 w-20 h-20 rounded-full bg-spice/15 blur-xl -z-10"
      />
      <div
        aria-hidden
        className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-saffron/20 blur-xl -z-10"
      />
    </div>
  );
}

/* ── App store glyphs (inline SVG so no asset deps) ─────────── */

function AppleGlyph({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d="M17.5,12.6c0-2.4 2-3.6 2.1-3.7c-1.1-1.6-2.9-1.8-3.5-1.8c-1.5-0.2-2.9 0.9-3.6 0.9c-0.8 0-1.9-0.9-3.1-0.9c-1.6 0-3.1 0.9-3.9 2.4c-1.7 2.9-0.4 7.2 1.2 9.5c0.8 1.2 1.7 2.5 3 2.4c1.2-0.1 1.7-0.8 3.1-0.8c1.4 0 1.9 0.8 3.2 0.8c1.3 0 2.1-1.2 2.9-2.4c0.9-1.4 1.3-2.7 1.3-2.8C20.1 16.1 17.5 15.1 17.5 12.6zM15.1 5.5c0.6-0.8 1.1-1.8 1-2.8c-0.9 0-2 0.6-2.6 1.3c-0.6 0.7-1.2 1.7-1 2.7C13.4 6.8 14.4 6.3 15.1 5.5z" />
    </svg>
  );
}

function PlayGlyph({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="play-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FAF6EE" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FAF6EE" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <path
        d="M3.7 2.6a1 1 0 0 0-1 1v16.8a1 1 0 0 0 1 1l9-9.4-9-9.4z"
        fill="url(#play-a)"
      />
      <path
        d="m12.7 12 3.9-3.9-12.9-5.5 9 9.4z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="m12.7 12-9 9.4 12.9-5.5L12.7 12z"
        fill="currentColor"
        opacity="0.7"
      />
      <path
        d="m16.6 8.1-3.9 3.9 3.9 3.9 3.6-2c1.2-0.7 1.2-2.3 0-3l-3.6-2.8z"
        fill="currentColor"
      />
    </svg>
  );
}
