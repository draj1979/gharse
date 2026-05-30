import Link from "next/link";
import type { Metadata } from "next";
import { Star, MapPin } from "lucide-react";
import { getChefs } from "@/lib/queries";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { SetupNotice } from "@/components/app/SetupNotice";

export const metadata: Metadata = {
  title: "Order home-cooked meals — GharSe",
};

export default async function OrderPage() {
  const chefs = await getChefs();

  return (
    <main className="flex-1 px-5 py-10 md:px-10">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-display text-3xl text-ink md:text-4xl">
          Home chefs near you
        </h1>
        <p className="mt-2 text-ink-soft">
          Fresh ghar ka khana, cooked to order in Bangalore.
        </p>

        {!isSupabaseConfigured() ? (
          <div className="mt-10">
            <SetupNotice />
          </div>
        ) : chefs.length === 0 ? (
          <p className="mt-10 text-ink-soft">
            No chefs available yet. Check back soon.
          </p>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {chefs.map((chef) => (
              <Link
                key={chef.id}
                href={`/order/chef/${chef.id}`}
                className="group rounded-2xl border border-paper-border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl text-ink">
                      {chef.kitchen_name}
                    </h2>
                    <p className="text-sm text-ink-soft">by {chef.name}</p>
                  </div>
                  <span className="flex items-center gap-1 rounded-full bg-cream-deep px-2 py-1 text-xs font-medium text-ink">
                    <Star className="size-3 fill-spice text-spice" />
                    {chef.rating.toFixed(1)}
                  </span>
                </div>
                {chef.bio && (
                  <p className="mt-3 line-clamp-2 text-sm text-ink-soft">
                    {chef.bio}
                  </p>
                )}
                <div className="mt-4 flex items-center gap-3 text-xs text-ink-soft">
                  <span className="flex items-center gap-1">
                    <MapPin className="size-3.5" />
                    {chef.area}
                  </span>
                  {chef.is_veg_only && (
                    <span className="rounded-full bg-leaf/10 px-2 py-0.5 font-medium text-leaf">
                      Pure veg
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
