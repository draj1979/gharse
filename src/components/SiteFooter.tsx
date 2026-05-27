import Link from "next/link";
import { Mail, MessageCircle, Heart } from "lucide-react";

type LinkItem = { label: string; href: string };

const PRODUCT: LinkItem[] = [
  { label: "How it works", href: "#how" },
  { label: "Cities we serve", href: "#cities" },
  { label: "Get the app", href: "#download" },
  { label: "FAQ", href: "#faq" },
];

const COMPANY: LinkItem[] = [
  { label: "About us", href: "#" },
  { label: "Stories", href: "#stories" },
  { label: "Press kit", href: "#" },
  { label: "Careers", href: "#" },
];

const CHEFS: LinkItem[] = [
  { label: "Apply as a chef", href: "#apply" },
  { label: "Earnings calculator", href: "#" },
  { label: "FSSAI help", href: "#" },
  { label: "Chef stories", href: "#stories" },
];

const LEGAL: LinkItem[] = [
  { label: "Terms of service", href: "#" },
  { label: "Privacy policy", href: "#" },
  { label: "Refund policy", href: "#" },
  { label: "Hygiene & food safety", href: "#" },
];

const SOCIALS: {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { label: "Instagram", href: "#", icon: InstagramGlyph },
  { label: "X", href: "#", icon: XGlyph },
  { label: "LinkedIn", href: "#", icon: LinkedinGlyph },
  { label: "YouTube", href: "#", icon: YoutubeGlyph },
];

export function SiteFooter() {
  return (
    <footer id="download" className="bg-cream-deep border-t border-paper-border/60">
      <div className="max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand block */}
          <div className="lg:col-span-5">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-xl bg-ink text-cream flex items-center justify-center shadow-sm">
                <span className="font-display text-xl font-semibold leading-none translate-y-[1px]">
                  g
                </span>
              </div>
              <span className="font-display text-3xl tracking-tight text-ink">
                GharSe
              </span>
            </Link>

            <p className="text-[15px] leading-relaxed text-ink-soft max-w-sm">
              Home-cooked meals, delivered daily. From a neighbour who cooks
              the way your mother does — and a daily handover that takes you
              twenty seconds.
            </p>

            {/* App store mini CTAs */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                href="#download"
                aria-label="Download on the App Store"
                className="group inline-flex items-center gap-2.5 bg-ink text-cream pl-3 pr-4 py-2.5 rounded-xl hover:bg-ink/90 transition"
              >
                <AppleGlyph className="w-5 h-5 -mt-0.5" />
                <span className="flex flex-col leading-tight text-left">
                  <span className="text-[9px] uppercase tracking-[0.14em] opacity-70">
                    Download on the
                  </span>
                  <span className="text-sm font-semibold">App Store</span>
                </span>
              </Link>
              <Link
                href="#download"
                aria-label="Get it on Google Play"
                className="group inline-flex items-center gap-2.5 bg-ink text-cream pl-3 pr-4 py-2.5 rounded-xl hover:bg-ink/90 transition"
              >
                <PlayGlyph className="w-5 h-5" />
                <span className="flex flex-col leading-tight text-left">
                  <span className="text-[9px] uppercase tracking-[0.14em] opacity-70">
                    Get it on
                  </span>
                  <span className="text-sm font-semibold">Google Play</span>
                </span>
              </Link>
            </div>

            {/* Contact */}
            <div className="mt-7 space-y-2 text-sm">
              <a
                href="mailto:hello@gharse.app"
                className="inline-flex items-center gap-2 text-ink-soft hover:text-saffron-deep transition"
              >
                <Mail size={14} className="text-saffron-deep" />
                hello@gharse.app
              </a>
              <div>
                <a
                  href="#whatsapp"
                  className="inline-flex items-center gap-2 text-ink-soft hover:text-saffron-deep transition"
                >
                  <MessageCircle size={14} className="text-saffron-deep" />
                  +91 80 4567 8910 · WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Link columns */}
          <nav
            aria-label="Footer"
            className="lg:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10"
          >
            <FooterCol title="Product" links={PRODUCT} />
            <FooterCol title="Company" links={COMPANY} />
            <FooterCol title="For chefs" links={CHEFS} />
            <FooterCol title="Legal" links={LEGAL} />
          </nav>
        </div>

        {/* Divider */}
        <div className="mt-14 pt-7 border-t border-paper-border flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-6">
          <p className="text-xs text-ink-soft leading-relaxed">
            © {new Date().getFullYear()} GharSe Foods Pvt Ltd · Made with{" "}
            <Heart
              size={11}
              className="inline-block fill-terracotta text-terracotta align-baseline mx-0.5 -mb-0.5"
            />{" "}
            in Bangalore · FSSAI Reg. 12624076000123
          </p>

          <ul className="flex items-center gap-2.5" aria-label="Social links">
            {SOCIALS.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="w-9 h-9 rounded-full bg-cream border border-paper-border text-ink-soft hover:text-saffron-deep hover:border-saffron/40 transition flex items-center justify-center"
                  >
                    <Icon className="w-[15px] h-[15px]" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}

/* ── pieces ────────────────────────────────────────────────── */

function FooterCol({ title, links }: { title: string; links: LinkItem[] }) {
  return (
    <div>
      <h3 className="text-[11px] uppercase tracking-[0.2em] font-semibold text-ink mb-4">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link
              href={l.href}
              className="text-sm text-ink-soft hover:text-saffron-deep transition"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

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

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  );
}

function XGlyph({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.452-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
    </svg>
  );
}

function LinkedinGlyph({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d="M20.452 20.452h-3.554v-5.569c0-1.328-.024-3.037-1.85-3.037-1.852 0-2.135 1.445-2.135 2.939v5.667H9.359V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.452v6.289zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.063 2.063 0 1 1 2.063 2.065zm1.778 13.019H3.555V9h3.56v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451c.978 0 1.778-.773 1.778-1.729V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function YoutubeGlyph({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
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
      <path
        d="M3.7 2.6a1 1 0 0 0-1 1v16.8a1 1 0 0 0 1 1l9-9.4-9-9.4z"
        fill="currentColor"
        opacity="0.95"
      />
      <path d="m12.7 12 3.9-3.9-12.9-5.5 9 9.4z" fill="currentColor" opacity="0.9" />
      <path d="m12.7 12-9 9.4 12.9-5.5L12.7 12z" fill="currentColor" opacity="0.7" />
      <path
        d="m16.6 8.1-3.9 3.9 3.9 3.9 3.6-2c1.2-0.7 1.2-2.3 0-3l-3.6-2.8z"
        fill="currentColor"
      />
    </svg>
  );
}
