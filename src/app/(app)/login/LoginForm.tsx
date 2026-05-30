"use client";

import { useActionState, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { sendOtp, verifyOtp, type AuthState } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initial: AuthState = { ok: false };

export function LoginForm() {
  const next = useSearchParams().get("next") ?? "/order";
  const [step, setStep] = useState<"phone" | "otp">("phone");

  const [sendState, sendAction, sending] = useActionState(sendOtp, initial);
  const [verifyState, verifyAction, verifying] = useActionState(
    verifyOtp,
    initial,
  );

  useEffect(() => {
    if (sendState.ok && sendState.phone) setStep("otp");
  }, [sendState]);

  const phone = sendState.phone ?? "";

  return (
    <div className="w-full max-w-sm rounded-2xl border border-paper-border bg-card p-6 shadow-sm">
      <h1 className="font-display text-2xl text-ink">Sign in to order</h1>
      <p className="mt-1 mb-6 text-sm text-ink-soft">
        We&apos;ll text you a one-time code. No password needed.
      </p>

      {step === "phone" ? (
        <form action={sendAction} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="phone">Mobile number</Label>
            <div className="flex items-center gap-2">
              <span className="grid h-10 place-items-center rounded-lg border border-border bg-cream-deep px-3 text-sm text-ink-soft">
                +91
              </span>
              <Input
                id="phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="98765 43210"
                required
              />
            </div>
          </div>
          {sendState.error && (
            <p className="text-sm text-destructive">{sendState.error}</p>
          )}
          <Button type="submit" size="lg" className="w-full" disabled={sending}>
            {sending ? "Sending…" : "Send code"}
          </Button>
        </form>
      ) : (
        <form action={verifyAction} className="space-y-4">
          <input type="hidden" name="phone" value={phone} />
          <input type="hidden" name="next" value={next} />
          <div className="space-y-1.5">
            <Label htmlFor="token">Enter the 6-digit code</Label>
            <Input
              id="token"
              name="token"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="••••••"
              maxLength={6}
              required
            />
            <p className="text-xs text-ink-soft">Sent to {phone}</p>
          </div>
          {verifyState.error && (
            <p className="text-sm text-destructive">{verifyState.error}</p>
          )}
          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={verifying}
          >
            {verifying ? "Verifying…" : "Verify & continue"}
          </Button>
          <button
            type="button"
            onClick={() => setStep("phone")}
            className="w-full text-center text-sm text-ink-soft hover:text-ink"
          >
            Change number
          </button>
        </form>
      )}
    </div>
  );
}
