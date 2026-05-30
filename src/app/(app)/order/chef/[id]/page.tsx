import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Star, MapPin } from "lucide-react";
import { getChef, getMenu } from "@/lib/queries";
import { MenuList } from "@/components/app/MenuList";

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const chef = await getChef(id);
  return { title: chef ? `${chef.kitchen_name} — GharSe` : "Chef — GharSe" };
}

export default async function ChefPage({ params }: Params) {
  const { id } = await params;
  const chef = await getChef(id);
  if (!chef) notFound();

  const menu = await getMenu(chef.id);

  return (
    <main className="flex-1 px-5 py-10 md:px-10">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/order"
          className="inline-flex items-center gap-1.5 text-sm text-ink-soft transition hover:text-ink"
        >
          <ArrowLeft className="size-4" /> All chefs
        </Link>

        <div className="mt-5 rounded-2xl border border-paper-border bg-card p-6 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="font-display text-2xl text-ink md:text-3xl">
                {chef.kitchen_name}
              </h1>
              <p className="text-ink-soft">by {chef.name}</p>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-cream-deep px-2.5 py-1 text-sm font-medium text-ink">
              <Star className="size-3.5 fill-spice text-spice" />
              {chef.rating.toFixed(1)}
            </span>
          </div>
          {chef.bio && <p className="mt-3 text-sm text-ink-soft">{chef.bio}</p>}
          <div className="mt-4 flex items-center gap-3 text-xs text-ink-soft">
            <span className="flex items-center gap-1">
              <MapPin className="size-3.5" />
              {chef.area}, {chef.city}
            </span>
            {chef.is_veg_only && (
              <span className="rounded-full bg-leaf/10 px-2 py-0.5 font-medium text-leaf">
                Pure veg
              </span>
            )}
          </div>
        </div>

        <h2 className="mt-8 font-display text-xl text-ink">Today&apos;s menu</h2>
        {menu.length === 0 ? (
          <p className="mt-4 text-ink-soft">
            This kitchen hasn&apos;t added dishes yet.
          </p>
        ) : (
          <MenuList items={menu} />
        )}
      </div>
    </main>
  );
}
