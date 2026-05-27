"use client";

import { motion } from "framer-motion";
import {
  Home,
  ListChecks,
  IndianRupee,
  Percent,
  ArrowRight,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const easeOut = [0.22, 1, 0.36, 1] as const;

type ValueProp = {
  icon: LucideIcon;
  title: string;
  body: string;
};

const VALUE_PROPS: ValueProp[] = [
  {
    icon: Home,
    title: "Cook from your own kitchen",
    body: "No commercial rent, no FSSAI scramble on day one. We help with licensing once you're ready to scale.",
  },
  {
    icon: ListChecks,
    title: "You set the menu and the hours",
    body: "Cook what you cook. Take Tuesdays off. Pause the kitchen for the wedding back home. We never tell you what to make.",
  },
  {
    icon: IndianRupee,
    title: "Earnings that feel like a salary",
    body: "Subscribers pay upfront for the month. Your payout lands on the 1st — not in tip-jar dribbles after every order.",
  },
  {
    icon: Percent,
    title: "0% commission for your first month",
    body: "Try us without risk. After that, a flat 12% — no surge pricing, no hidden fees eating into your profit.",
  },
];

export function Providers() {
  return (
    <section
      id="providers"
      className="relative bg-ink text-cream"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 25%, oklch(0.69 0.165 47 / 0.10) 0, transparent 55%), radial-gradient(circle at 85% 75%, oklch(0.594 0.058 132 / 0.08) 0, transparent 50%)",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 md:px-10 py-20 md:py-28 grid lg:grid-cols-12 gap-10 lg:gap-14">
        {/* ── Left: copy + value props ──────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="lg:col-span-7"
        >
          <p className="text-xs uppercase tracking-[0.22em] text-saffron mb-4">
            For home chefs
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.02] text-cream">
            Your kitchen. Your menu.{" "}
            <span className="italic text-saffron">Your hours.</span>
          </h2>
          <p className="mt-6 text-base md:text-lg leading-relaxed text-cream/70 max-w-xl">
            Earn a real, recurring income cooking the same food you already
            cook for your family. No restaurant rent. No commission-hungry
            aggregator. Just neighbours, eating well, paying you on the 1st.
          </p>

          {/* Value props */}
          <ul className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-7 max-w-2xl">
            {VALUE_PROPS.map((vp, i) => {
              const Icon = vp.icon;
              return (
                <motion.li
                  key={vp.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: 0.08 + i * 0.07,
                    ease: easeOut,
                  }}
                  className="flex gap-3.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-saffron/15 text-saffron border border-saffron/30 flex items-center justify-center shrink-0">
                    <Icon size={16} strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="font-display text-lg leading-snug tracking-tight text-cream mb-1">
                      {vp.title}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-cream/65">
                      {vp.body}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ul>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.45, ease: easeOut }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#apply"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-saffron text-cream font-medium hover:bg-saffron-deep transition-colors shadow-[0_10px_30px_-12px_oklch(0.69_0.165_47_/_0.7)]"
            >
              Apply to cook with us
              <ArrowRight size={18} className="transition group-hover:translate-x-0.5" />
            </a>
            <span className="text-sm text-cream/60">
              Reviewed within 48 hours · onboarding in your language
            </span>
          </motion.div>
        </motion.div>

        {/* ── Right: earnings preview card ──────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.2, ease: easeOut }}
          className="lg:col-span-5 self-start"
        >
          <EarningsCard />
        </motion.div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────
   Earnings preview — styled like a salary slip / payout report.
   ──────────────────────────────────────────────────────────── */

function EarningsCard() {
  const rows = [
    { label: "Active subscribers", value: "47" },
    { label: "Tiffins delivered", value: "862" },
    { label: "Gross earnings", value: "₹73,500" },
    { label: "Commission (12%)", value: "−₹8,820", muted: true },
  ];

  return (
    <div className="relative">
      <div className="relative bg-cream text-ink rounded-3xl p-7 border border-paper-border shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-ink-soft">
              Monthly payout
            </div>
            <div className="font-display text-2xl tracking-tight mt-0.5">
              Anjali Hegde
            </div>
            <div className="text-xs text-ink-soft mt-0.5">
              Indiranagar · 8 months on GharSe
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-medium px-2 py-1 rounded-full bg-leaf/15 text-leaf border border-leaf/30">
            <Sparkles size={10} />
            Paid · 1 Aug
          </span>
        </div>

        {/* Rows */}
        <dl className="space-y-3 mb-5">
          {rows.map((r) => (
            <div
              key={r.label}
              className="flex items-baseline justify-between gap-3 border-b border-paper-border pb-3 last:border-0 last:pb-0"
            >
              <dt className="text-sm text-ink-soft">{r.label}</dt>
              <dd
                className={`font-mono text-[15px] tabular-nums ${
                  r.muted ? "text-ink-soft" : "text-ink font-medium"
                }`}
              >
                {r.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Net payout */}
        <div className="bg-cream-deep rounded-2xl p-4 border border-paper-border flex items-center justify-between">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-ink-soft">
              Net payout
            </div>
            <div className="font-display text-3xl text-ink leading-none mt-1">
              ₹64,680
            </div>
          </div>
          <div className="text-right text-xs text-ink-soft leading-snug">
            Credited to
            <br />
            <span className="font-mono text-ink">HDFC · ••• 4421</span>
          </div>
        </div>

        <p className="text-[11px] text-ink-soft mt-5 leading-relaxed">
          Indicative numbers based on a chef serving ~28 daily subscribers in
          Indiranagar. Your earnings depend on your menu, plan mix, and
          neighbourhood demand.
        </p>
      </div>

      {/* Decorative stamps */}
      <div
        aria-hidden
        className="absolute -top-4 -left-3 w-24 h-24 rounded-full bg-saffron/30 blur-2xl -z-0"
      />
      <div
        aria-hidden
        className="absolute -bottom-4 -right-3 w-24 h-24 rounded-full bg-spice/25 blur-2xl -z-0"
      />
    </div>
  );
}
