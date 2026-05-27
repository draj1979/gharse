"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowRight, CalendarClock, BellRing, Users, Flame } from "lucide-react";

const easeOut = [0.22, 1, 0.36, 1] as const;

const NEIGHBOURHOODS = [
  "Whitefield",
  "Koramangala",
  "HSR Layout",
  "Indiranagar",
  "Marathahalli",
  "Bellandur",
  "JP Nagar",
  "Jayanagar",
  "Banashankari",
  "Hebbal",
  "Yelahanka",
  "BTM Layout",
  "Sarjapur",
  "Electronic City",
];

type Upcoming = { city: string; state: string; eta: string };

const UPCOMING: Upcoming[] = [
  { city: "Hyderabad", state: "Telangana", eta: "August 2026" },
  { city: "Pune", state: "Maharashtra", eta: "October 2026" },
  { city: "Mumbai", state: "Maharashtra", eta: "December 2026" },
  { city: "Delhi NCR", state: "Delhi", eta: "Early 2027" },
];

export function Cities() {
  return (
    <section id="cities" className="relative">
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
            Where we serve
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.02] text-ink">
            Live in Bangalore.{" "}
            <span className="italic text-saffron">Cooking next</span> in four
            more cities.
          </h2>
          <p className="mt-6 text-base md:text-lg leading-relaxed text-ink-soft">
            We launch one city at a time — slowly, by neighbourhood, so every
            chef knows their customers and every tiffin arrives hot.
          </p>
        </motion.div>

        {/* Bangalore — live featured card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, delay: 0.08, ease: easeOut }}
          className="mt-12 relative"
        >
          <div className="relative bg-card border border-paper-border rounded-3xl p-7 md:p-10 shadow-[0_30px_60px_-20px_oklch(0.232_0.010_67_/_0.15)] overflow-hidden">
            {/* Decorative wash */}
            <div
              aria-hidden
              className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-saffron/15 blur-3xl"
            />
            <div
              aria-hidden
              className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-leaf/12 blur-3xl"
            />

            <div className="relative grid md:grid-cols-12 gap-8 md:gap-10 items-start">
              {/* Left: city headline + stats */}
              <div className="md:col-span-5">
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] font-medium px-2.5 py-1 rounded-full bg-leaf/15 text-leaf border border-leaf/30 mb-5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-leaf opacity-60 animate-ping" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-leaf" />
                  </span>
                  Live now
                </span>

                <h3 className="font-display text-5xl md:text-6xl tracking-tight leading-none text-ink">
                  Bangalore
                </h3>
                <p className="text-sm text-ink-soft mt-2">Karnataka · since Feb 2026</p>

                <dl className="mt-7 grid grid-cols-3 gap-3 max-w-md">
                  <Stat icon={Users} value="200+" label="home chefs" />
                  <Stat icon={MapPin} value="14" label="neighbourhoods" />
                  <Stat icon={Flame} value="12k+" label="tiffins / month" />
                </dl>

                <a
                  href="#download"
                  className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-ink text-cream font-medium text-sm hover:bg-ink/90 transition"
                >
                  Find a chef near you
                  <ArrowRight size={16} />
                </a>
              </div>

              {/* Right: neighbourhood chips */}
              <div className="md:col-span-7">
                <p className="text-[11px] uppercase tracking-[0.18em] text-ink-soft mb-4">
                  Active neighbourhoods
                </p>
                <ul className="flex flex-wrap gap-2">
                  {NEIGHBOURHOODS.map((n) => (
                    <li
                      key={n}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm bg-cream-deep text-ink border border-paper-border"
                    >
                      <MapPin size={11} className="text-saffron-deep" />
                      {n}
                    </li>
                  ))}
                  <li className="inline-flex items-center px-3 py-1.5 rounded-full text-sm text-ink-soft border border-dashed border-paper-border">
                    + 6 more rolling out
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Coming soon — four cities */}
        <div className="mt-10">
          <div className="flex items-baseline justify-between mb-5 px-1">
            <p className="text-[11px] uppercase tracking-[0.22em] text-ink-soft">
              Coming soon
            </p>
            <p className="text-xs text-ink-soft hidden sm:block">
              Tap a city to join the waitlist
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {UPCOMING.map((u, i) => (
              <motion.a
                key={u.city}
                href="#waitlist"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: 0.05 + i * 0.07,
                  ease: easeOut,
                }}
                className="group bg-cream-deep/50 border border-paper-border rounded-2xl p-5 transition hover:-translate-y-1 hover:bg-card hover:border-saffron/40"
              >
                <div className="flex items-start justify-between mb-4">
                  <MapPin
                    size={18}
                    className="text-ink-soft group-hover:text-saffron-deep transition"
                  />
                  <span className="text-[10px] uppercase tracking-wider text-ink-soft inline-flex items-center gap-1">
                    <CalendarClock size={10} />
                    {u.eta}
                  </span>
                </div>
                <div className="font-display text-2xl tracking-tight text-ink leading-tight">
                  {u.city}
                </div>
                <div className="text-xs text-ink-soft mt-0.5">{u.state}</div>

                <div className="mt-5 pt-4 border-t border-paper-border/70 flex items-center justify-between">
                  <span className="text-xs text-ink-soft inline-flex items-center gap-1.5">
                    <BellRing size={12} className="text-saffron-deep" />
                    Notify me
                  </span>
                  <ArrowRight
                    size={14}
                    className="text-ink-soft group-hover:translate-x-0.5 group-hover:text-saffron-deep transition"
                  />
                </div>
              </motion.a>
            ))}
          </div>

          {/* Tiny waitlist hint for mobile / non-hover */}
          <p className="mt-6 text-center text-xs text-ink-soft sm:hidden">
            Tap a city to join the waitlist.
          </p>
        </div>
      </div>
    </section>
  );
}

function Stat({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  value: string;
  label: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-saffron-deep mb-1">
        <Icon size={13} />
        <span className="font-display text-2xl text-ink leading-none">
          {value}
        </span>
      </div>
      <div className="text-[11px] text-ink-soft leading-tight">{label}</div>
    </div>
  );
}
