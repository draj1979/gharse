import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getMyChef } from "@/lib/queries";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { OnboardingForm } from "@/components/chef/OnboardingForm";
import { SetupNotice } from "@/components/app/SetupNotice";

export const metadata: Metadata = {
  title: "Start your kitchen — GharSe",
};

export default async function OnboardingPage() {
  if (!isSupabaseConfigured()) {
    return (
      <main className="flex flex-1 items-center justify-center px-5 py-16">
        <SetupNotice />
      </main>
    );
  }

  const chef = await getMyChef();
  if (chef) redirect("/chef");

  return (
    <main className="flex flex-1 items-center justify-center px-5 py-12">
      <OnboardingForm />
    </main>
  );
}
