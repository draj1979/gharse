"use client";

import { motion } from "framer-motion";
import { Quote, Star, MapPin } from "lucide-react";

const easeOut = [0.22, 1, 0.36, 1] as const;

type Audience = "eater" | "chef";

type Testimonial = {
  initial: string;
  name: string;
  role: string;
  location: string;
  duration: string;
  audience: Audience;
  quote: string;
};

const FEATURED: Testimonial = {
  initial: "P",
  name: "Priya R.",
  role: "Product designer",
  location: "Whitefield",
  duration: "6 months on GharSe",
  audience: "eater",
  quote:
    "I tried three tiffin services before GharSe. They all started okay and turned into watery dal within a week. With Sunita aunty, my Tuesdays are bhindi sabzi the way my mother makes it. I don't have to think about lunch any more — I just eat.",
};

const SECONDARY: Testimonial[] = [
  {
    initial: "S",
    name: "Sunita Devi",
    role: "Home chef",
    location: "Banashankari",
    duration: "11 months on GharSe",
    audience: "chef",
    quote:
      "I was cooking for my family of four anyway. Now I cook for forty. The kids in Whitefield write me thank-you notes for my besan laddoo. My husband still doesn't believe I'm earning ₹70,000 from our own kitchen.",
  },
  {
    initial: "K",
    name: "Karthik V.",
    role: "Junior engineer · PG dweller",
    location: "HSR Layout",
    duration: "3 months on GharSe",
    audience: "eater",
    quote:
      "PG mess food was killing me — same chana masala every other day. GharSe is the closest thing to amma's cooking I've had since moving here. Aunty even messages on Diwali asking what sweets I want extra.",
  },
];

export function Testimonials() {
  return (
    <section id="stories" className="relative border-t border-paper-border/60 bg-cream-deep/35">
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
            From the dabba club
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.02] text-ink">
            People who{" "}
            <span className="italic text-saffron">eat with us.</span>
          </h2>
          <p className="mt-6 text-base md:text-lg leading-relaxed text-ink-soft">
            Real names, real neighbourhoods. We don't pay for reviews — and we
            don't filter the awkward ones.
          </p>
        </motion.div>

        {/* Featured + secondary grid */}
        <div className="mt-12 grid lg:grid-cols-12 gap-5">
          {/* Featured (lg:7) */}
          <motion.figure
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: easeOut }}
            className="lg:col-span-7 relative bg-card border border-paper-border rounded-3xl p-7 md:p-10 shadow-[0_30px_60px_-20px_oklch(0.232_0.010_67_/_0.16)] overflow-hidden"
          >
            {/* Decorative blot */}
            <div
              aria-hidden
              className="absolute -top-20 -right-12 w-60 h-60 rounded-full bg-saffron/15 blur-3xl"
            />

            <Quote
              size={36}
              strokeWidth={1.25}
              className="text-saffron-deep/70 mb-5 relative"
            />

            <blockquote className="font-display italic text-2xl md:text-3xl leading-[1.25] text-ink tracking-tight relative max-w-[36rem]">
              {FEATURED.quote}
            </blockquote>

            <figcaption className="mt-8 flex items-center gap-4 relative">
              <Avatar initial={FEATURED.initial} audience={FEATURED.audience} size="lg" />
              <div className="leading-tight flex-1 min-w-0">
                <div className="text-base font-semibold text-ink">
                  {FEATURED.name}
                </div>
                <div className="text-sm text-ink-soft truncate">
                  {FEATURED.role}
                </div>
                <div className="text-xs text-ink-soft mt-1 inline-flex items-center gap-2">
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={11} />
                    {FEATURED.location}
                  </span>
                  <span aria-hidden>·</span>
                  <span>{FEATURED.duration}</span>
                </div>
              </div>
              <StarRow />
            </figcaption>
          </motion.figure>

          {/* Secondary (lg:5) */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {SECONDARY.map((t, i) => (
              <motion.figure
                key={t.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: 0.12 + i * 0.1,
                  ease: easeOut,
                }}
                className="bg-card border border-paper-border rounded-2xl p-6 flex flex-col"
              >
                <Quote size={22} strokeWidth={1.5} className="text-saffron-deep/60 mb-3" />
                <blockquote className="font-display italic text-[17px] leading-snug text-ink mb-5 flex-1">
                  {t.quote}
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <Avatar initial={t.initial} audience={t.audience} size="sm" />
                  <div className="leading-tight flex-1 min-w-0">
                    <div className="text-sm font-semibold text-ink truncate">
                      {t.name}
                    </div>
                    <div className="text-xs text-ink-soft truncate">
                      {t.role} · {t.location}
                    </div>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── helpers ───────────────────────────────────────────────── */

function Avatar({
  initial,
  audience,
  size = "sm",
}: {
  initial: string;
  audience: Audience;
  size?: "sm" | "lg";
}) {
  const isLarge = size === "lg";
  const bg = audience === "chef" ? "bg-terracotta/15" : "bg-saffron/15";
  const text = audience === "chef" ? "text-terracotta-deep" : "text-saffron-deep";
  const border = audience === "chef" ? "border-terracotta/30" : "border-saffron/30";
  return (
    <div
      className={`relative ${
        isLarge ? "w-14 h-14 text-2xl" : "w-10 h-10 text-base"
      } rounded-full border ${bg} ${text} ${border} flex items-center justify-center font-display shrink-0`}
    >
      {initial}
      {audience === "chef" && (
        <span
          className="absolute -bottom-1 -right-1 text-[9px] px-1 py-0.5 rounded-full bg-leaf/15 text-leaf border border-leaf/30 font-sans font-medium leading-none uppercase tracking-wider"
          aria-label="Home chef"
          title="Home chef"
        >
          chef
        </span>
      )}
    </div>
  );
}

function StarRow() {
  return (
    <div
      className="hidden md:flex items-center gap-0.5 text-saffron"
      aria-label="Five out of five stars"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} size={13} className="fill-saffron text-saffron" />
      ))}
    </div>
  );
}
