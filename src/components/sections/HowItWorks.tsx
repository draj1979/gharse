"use client";

import { motion } from "framer-motion";
import {
  Compass,
  CalendarRange,
  Wallet,
  Package,
  MapPin,
  Star,
  Check,
  type LucideIcon,
} from "lucide-react";

const easeOut = [0.22, 1, 0.36, 1] as const;

type Step = {
  n: string;
  icon: LucideIcon;
  title: string;
  body: string;
  mini: React.ReactNode;
};

const STEPS: Step[] = [
  {
    n: "01",
    icon: Compass,
    title: "Discover chefs near you",
    body: "Browse home cooks in your neighbourhood. See today's menu, ratings, and what last week's customers had to say.",
    mini: <ChefChip />,
  },
  {
    n: "02",
    icon: CalendarRange,
    title: "Pick a plan",
    body: "Daily, weekly, or monthly. Veg, non-veg, Jain, low-oil — your call. Skip days whenever you travel.",
    mini: <PlanPills />,
  },
  {
    n: "03",
    icon: Wallet,
    title: "Pay once",
    body: "UPI, cards, wallets. Transparent pricing — taxes and delivery included. No surge, no surprises.",
    mini: <PriceRow />,
  },
  {
    n: "04",
    icon: Package,
    title: "Receive, fresh",
    body: "Hot tiffin at your office, PG, or co-working desk. Tracked live. Packed within 45 minutes of being cooked.",
    mini: <DeliveryPill />,
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative">
      <div className="max-w-6xl mx-auto px-5 md:px-10 py-20 md:py-28">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="max-w-2xl"
        >
          <p className="text-xs uppercase tracking-[0.22em] text-saffron-deep mb-4">
            How it works
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.02] text-ink">
            Four steps. Then lunch just{" "}
            <span className="italic text-saffron">shows up.</span>
          </h2>
          <p className="mt-6 text-base md:text-lg leading-relaxed text-ink-soft">
            Set it once. Your dabba arrives at the same time, the same way,
            from someone you can put a face to.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {/* Subtle connector line on lg+ */}
          <div
            aria-hidden
            className="hidden lg:block absolute top-[5.25rem] left-[7%] right-[7%] h-px ink-divider"
          />

          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.article
                key={step.n}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.1,
                  ease: easeOut,
                }}
                className="relative bg-card border border-paper-border rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-22px_oklch(0.232_0.010_67_/_0.18)]"
              >
                {/* Number + icon row */}
                <div className="flex items-start justify-between mb-6 relative z-10">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-saffron/12 text-saffron-deep border border-saffron/25">
                    <Icon size={19} strokeWidth={1.75} />
                  </div>
                  <span className="font-display text-3xl leading-none text-paper-border select-none">
                    {step.n}
                  </span>
                </div>

                <h3 className="font-display text-xl leading-snug tracking-tight text-ink mb-2.5">
                  {step.title}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-ink-soft mb-5">
                  {step.body}
                </p>

                {/* Mini visual */}
                <div className="pt-4 border-t border-paper-border/70">
                  {step.mini}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Mini-visuals per step (kept tiny, in-tone) ─────────────── */

function ChefChip() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-8 h-8 rounded-full bg-saffron/15 border border-saffron/30 flex items-center justify-center font-display text-sm text-saffron-deep shrink-0">
        A
      </div>
      <div className="leading-tight min-w-0">
        <div className="text-sm font-medium text-ink truncate">Anjali H.</div>
        <div className="text-[11px] text-ink-soft inline-flex items-center gap-1">
          <MapPin size={9} /> Indiranagar
        </div>
      </div>
      <span className="ml-auto inline-flex items-center gap-0.5 text-xs font-medium text-saffron-deep">
        <Star size={10} className="fill-saffron text-saffron" />
        4.9
      </span>
    </div>
  );
}

function PlanPills() {
  return (
    <div className="flex flex-wrap gap-1.5">
      <span className="text-[11px] px-2 py-0.5 rounded-full bg-cream-deep text-ink-soft border border-paper-border">
        Daily
      </span>
      <span className="text-[11px] px-2 py-0.5 rounded-full bg-ink text-cream">
        Monthly
      </span>
      <span className="text-[11px] px-2 py-0.5 rounded-full bg-leaf/15 text-leaf border border-leaf/30">
        save 15%
      </span>
    </div>
  );
}

function PriceRow() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-1.5">
        <span className="text-[11px] px-1.5 py-0.5 rounded font-mono bg-cream-deep text-ink-soft border border-paper-border">
          UPI
        </span>
        <span className="text-[11px] px-1.5 py-0.5 rounded font-mono bg-cream-deep text-ink-soft border border-paper-border">
          Cards
        </span>
      </div>
      <div className="text-right leading-tight">
        <div className="text-sm font-semibold text-ink">₹2,200</div>
        <div className="text-[10px] text-ink-soft">/month · taxes incl.</div>
      </div>
    </div>
  );
}

function DeliveryPill() {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-1 rounded-full bg-leaf/15 text-leaf border border-leaf/30">
        <Check size={10} strokeWidth={3} />
        Arrives 1:15 pm
      </span>
      <span className="text-[11px] text-ink-soft inline-flex items-center gap-1">
        <MapPin size={10} /> Whitefield
      </span>
    </div>
  );
}
