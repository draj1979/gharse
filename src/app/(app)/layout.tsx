import { CartProvider } from "@/components/cart/CartProvider";
import { AppHeader } from "@/components/app/AppHeader";
import { CartBar } from "@/components/app/CartBar";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let user = null;
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    user = (await supabase.auth.getUser()).data.user;
  }

  return (
    <CartProvider>
      <AppHeader signedIn={!!user} />
      {children}
      <CartBar />
    </CartProvider>
  );
}
