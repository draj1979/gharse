"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const easeOut = [0.22, 1, 0.36, 1] as const;

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: "How much does a tiffin actually cost?",
    a: (
      <>
        <p>
          Anywhere from ₹110–₹160 per tiffin depending on the chef and menu. A
          monthly plan (Mon–Sat) runs ₹2,200–₹3,400 and saves you about 15% vs
          ordering day by day.
        </p>
        <p>
          Taxes and delivery are <em>always</em> included in the price you see —
          no last-minute surprises at checkout.
        </p>
      </>
    ),
  },
  {
    q: "What if I'm travelling, sick, or just don't want lunch that day?",
    a: (
      <p>
        Pause it in the app before 9 pm the previous evening. We carry the
        credit forward so you never lose a paid day. No phone calls. No
        convincing required.
      </p>
    ),
  },
  {
    q: "How are the chefs vetted? And what about hygiene?",
    a: (
      <p>
        Every chef goes through three steps before cooking for GharSe: a video
        walk-through of their kitchen, a tasting with our food team, and FSSAI
        registration (we help with the paperwork if it's their first time).
        Surprise inspections happen monthly. Any chef with two or more rating
        complaints in a month gets paused immediately.
      </p>
    ),
  },
  {
    q: "Can I get Jain, Gujarati, low-spice, or no-onion-no-garlic food?",
    a: (
      <p>
        Yes. Pick your dietary preferences during signup and you'll only see
        chefs who match. Allergens like peanut, dairy, and gluten are tagged at
        the dish level — not just the menu.
      </p>
    ),
  },
  {
    q: "What happens if I don't like a tiffin?",
    a: (
      <p>
        Rate it under 3★ in the app and we refund that day's cost — no
        questions, no forms. If you end up rating the same chef low three
        times, we'll proactively suggest a switch to someone better suited.
      </p>
    ),
  },
  {
    q: "Can I switch chefs without cancelling my plan?",
    a: (
      <p>
        Yes — your plan is with GharSe, not with one specific chef. Switch any
        time before 9 pm the previous evening. Your remaining credit follows
        you.
      </p>
    ),
  },
  {
    q: "Where in Bangalore do you deliver right now?",
    a: (
      <p>
        14 active neighbourhoods across the city — Whitefield, Koramangala,
        HSR, Indiranagar, Marathahalli, Bellandur, JP Nagar, Jayanagar,
        Banashankari, Hebbal, Yelahanka, BTM, Sarjapur, and Electronic City. If
        your pin code isn't on that list yet, drop it in the app and we'll text
        you when a chef opens up nearby.
      </p>
    ),
  },
  {
    q: "I cook well at home — how do I become a chef on GharSe?",
    a: (
      <p>
        Apply via the{" "}
        <a href="#apply" className="text-saffron-deep">
          home chef portal
        </a>
        . We review within 48 hours, help with FSSAI registration if you don't
        have one, and ship a starter kit (containers, thermal bag, branded
        tape). Your first month is commission-free; after that it's a flat 12%.
      </p>
    ),
  },
];

export function FAQ() {
  return (
    <section id="faq" className="relative">
      <div className="max-w-6xl mx-auto px-5 md:px-10 py-20 md:py-28 grid lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Left: header + contact bridge */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="lg:col-span-5 lg:sticky lg:top-28 self-start"
        >
          <p className="text-xs uppercase tracking-[0.22em] text-saffron-deep mb-4">
            Questions
          </p>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.02] text-ink">
            Everything you'd ask{" "}
            <span className="italic text-saffron">your dabbawala</span>
            <span className="text-ink">.</span>
          </h2>
          <p className="mt-6 text-base md:text-lg leading-relaxed text-ink-soft">
            The straight answers — pricing, hygiene, missed days, dietary
            stuff, and how to come on board as a chef.
          </p>

          {/* Contact bridge */}
          <div className="mt-10 bg-card border border-paper-border rounded-2xl p-5">
            <p className="text-sm font-medium text-ink mb-2.5">
              Still wondering something?
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:hello@gharse.app"
                className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-saffron-deep transition"
              >
                <Mail size={14} className="text-saffron-deep" />
                hello@gharse.app
              </a>
              <a
                href="#whatsapp"
                className="inline-flex items-center gap-2 text-sm text-ink-soft hover:text-saffron-deep transition"
              >
                <MessageCircle size={14} className="text-saffron-deep" />
                WhatsApp us · usually reply in &lt; 2 hours
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right: accordion */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: easeOut }}
          className="lg:col-span-7"
        >
          <Accordion
            type="single"
            collapsible
            defaultValue="item-0"
            className="bg-card border border-paper-border rounded-2xl px-5 md:px-7"
          >
            {FAQS.map((item, i) => (
              <AccordionItem key={item.q} value={`item-${i}`} className="border-paper-border">
                <AccordionTrigger className="text-base md:text-[17px] font-display text-ink py-5 hover:no-underline tracking-tight leading-snug">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-[15px] leading-relaxed text-ink-soft pb-5 pr-8">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
