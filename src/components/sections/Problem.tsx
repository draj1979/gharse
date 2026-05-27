"use client";

import { motion } from "framer-motion";
import { Microwave, AlarmClock, Coffee, HeartCrack, type LucideIcon } from "lucide-react";

const easeOut = [0.22, 1, 0.36, 1] as const;

type PainCard = {
  moment: string;
  icon: LucideIcon;
  title: string;
  body: string;
  tone: "terracotta" | "saffron" | "spice" | "leaf";
};

const PAIN_CARDS: PainCard[] = [
  {
    moment: "Monday · 12:47 pm",
    icon: Microwave,
    title: "Cloud kitchens taste like a microwave.",
    body: "'Home-style' on the menu, reheated-and-zapped on your plate. The same eight chains pretending to be eighty different brands.",
    tone: "terracotta",
  },
  {
    moment: "Wednesday · 7:00 am",
    icon: AlarmClock,
    title: "Cooking takes 90 minutes you don't have.",
    body: "Sabzi cutting, dal soaking, dabba packing — and by the time you log on, you're already half-tired before the first meeting.",
    tone: "saffron",
  },
  {
    moment: "Thursday · 1:15 pm",
    icon: Coffee,
    title: "The office canteen has been on loop since 2019.",
    body: "Paneer rice on Wednesday. Veg pulao on Thursday. You can predict next month's menu with disturbing accuracy.",
    tone: "spice",
  },
  {
    moment: "Friday · 10:30 pm",
    icon: HeartCrack,
    title: "Mom isn't here. Maggi isn't an answer.",
    body: "You came for the job. But there's only so much late-night biryani before you start missing your mother's dal.",
    tone: "leaf",
  },
];

const toneClasses: Record<PainCard["tone"], { bg: string; text: string; border: string }> = {
  terracotta: {
    bg: "bg-terracotta/10",
    text: "text-terracotta-deep",
    border: "border-terracotta/25",
  },
  saffron: {
    bg: "bg-saffron/12",
    text: "text-saffron-deep",
    border: "border-saffron/25",
  },
  spice: {
    bg: "bg-spice/12",
    text: "text-spice",
    border: "border-spice/25",
  },
  leaf: {
    bg: "bg-leaf/12",
    text: "text-leaf",
    border: "border-leaf/25",
  },
};

export function Problem() {
  return (
    <section id="problem" className="relative border-y border-paper-border/60 bg-cream-deep/35">
      <div className="max-w-6xl mx-auto px-5 md:px-10 py-20 md:py-28">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="max-w-2xl"
        >
          <p className="text-xs uppercase tracking-[0.22em] text-terracotta-deep mb-4">
            The problem
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.02] text-ink">
            It's 1 pm. You're starving.{" "}
            <span className="italic text-terracotta">Again.</span>
          </h2>
          <p className="mt-6 text-base md:text-lg leading-relaxed text-ink-soft">
            Six days a week in Whitefield or Koramangala. Calls back-to-back,
            no real lunch break. Eating well in this city has quietly become a
            daily problem nobody warned you about.
          </p>
        </motion.div>

        {/* Pain grid */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PAIN_CARDS.map((card, i) => {
            const tones = toneClasses[card.tone];
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: easeOut,
                }}
                className="group relative bg-card border border-paper-border rounded-2xl p-6 transition hover:-translate-y-1 hover:shadow-[0_24px_48px_-22px_oklch(0.232_0.010_67_/_0.18)]"
              >
                {/* moment + icon */}
                <div className="flex items-start justify-between mb-6">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-soft">
                    {card.moment}
                  </span>
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center border ${tones.bg} ${tones.text} ${tones.border}`}
                  >
                    <Icon size={18} strokeWidth={1.75} />
                  </div>
                </div>

                <h3 className="font-display text-xl leading-snug tracking-tight text-ink mb-2.5">
                  {card.title}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-ink-soft">
                  {card.body}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* Closer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: easeOut }}
          className="mt-14 text-center"
        >
          <p className="text-sm md:text-base text-ink-soft">
            GharSe was built so you stop having to figure this out every day.
          </p>
          <a
            href="#how"
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-saffron-deep hover:text-saffron transition"
          >
            See how it works
            <span aria-hidden>↓</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
