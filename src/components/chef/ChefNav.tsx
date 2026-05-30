"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/chef", label: "Orders" },
  { href: "/chef/menu", label: "Menu" },
];

export function ChefNav() {
  const pathname = usePathname();
  return (
    <div className="flex gap-1 rounded-full border border-paper-border bg-card p-1">
      {TABS.map((tab) => {
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              active
                ? "bg-ink text-cream"
                : "text-ink-soft hover:text-ink"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
