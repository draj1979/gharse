"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { ok: boolean; error?: string; phone?: string };

// Normalise an Indian mobile number to E.164 (+91XXXXXXXXXX).
function toE164(raw: string): string | null {
  const digits = raw.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return digits.length >= 12 ? digits : null;
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return `+${digits}`;
  return null;
}

export async function sendOtp(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const phone = toE164(String(formData.get("phone") ?? ""));
  if (!phone) {
    return { ok: false, error: "Enter a valid 10-digit mobile number." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({ phone });
  if (error) return { ok: false, error: error.message, phone };

  return { ok: true, phone };
}

export async function verifyOtp(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const phone = String(formData.get("phone") ?? "");
  const token = String(formData.get("token") ?? "").trim();
  const next = String(formData.get("next") ?? "/order");

  if (!phone || token.length < 4) {
    return { ok: false, error: "Enter the code we sent you.", phone };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.verifyOtp({
    phone,
    token,
    type: "sms",
  });
  if (error) return { ok: false, error: error.message, phone };

  redirect(next.startsWith("/") ? next : "/order");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/order");
}
