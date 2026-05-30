import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getMyChef, getChefMenu } from "@/lib/queries";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { ChefNav } from "@/components/chef/ChefNav";
import { MenuManager } from "@/components/chef/MenuManager";
import { SetupNotice } from "@/components/app/SetupNotice";

export const metadata: Metadata = {
  title: "Manage menu — GharSe",
};

export default async function ChefMenuPage() {
  if (!isSupabaseConfigured()) {
    return (
      <main className="flex flex-1 items-center justify-center px-5 py-16">
        <SetupNotice />
      </main>
    );
  }

  const chef = await getMyChef();
  if (!chef) redirect("/chef/onboarding");

  const items = await getChefMenu(chef.id);

  return (
    <main className="flex-1 px-5 py-10 md:px-10">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-3xl text-ink">Your menu</h1>
          <ChefNav />
        </div>
        <div className="mt-8">
          <MenuManager items={items} />
        </div>
      </div>
    </main>
  );
}
