"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  createChefProfile,
  type ChefActionState,
} from "@/app/(app)/chef/actions";

const initial: ChefActionState = { ok: false };

export function OnboardingForm() {
  const [state, action, pending] = useActionState(createChefProfile, initial);

  return (
    <form
      action={action}
      className="w-full max-w-lg space-y-5 rounded-2xl border border-paper-border bg-card p-6 shadow-sm"
    >
      <div>
        <h1 className="font-display text-2xl text-ink">Start your kitchen</h1>
        <p className="mt-1 text-sm text-ink-soft">
          Tell us about your home kitchen. You can edit this later.
        </p>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="kitchen_name">Kitchen name *</Label>
        <Input
          id="kitchen_name"
          name="kitchen_name"
          placeholder="e.g. Amma's Kitchen"
          required
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="name">Your name *</Label>
        <Input id="name" name="name" placeholder="e.g. Lakshmi Iyer" required />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="city">City *</Label>
          <Input id="city" name="city" placeholder="Bangalore" required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="area">Area *</Label>
          <Input id="area" name="area" placeholder="Indiranagar" required />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="bio">About your cooking</Label>
        <Input
          id="bio"
          name="bio"
          placeholder="Authentic home-style South Indian meals"
        />
      </div>
      <label className="flex w-fit items-center gap-2 text-sm text-ink">
        <input
          type="checkbox"
          name="is_veg_only"
          className="size-4 accent-leaf"
        />
        Pure vegetarian kitchen
      </label>

      {state.error && <p className="text-sm text-destructive">{state.error}</p>}

      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? "Creating…" : "Create kitchen"}
      </Button>
    </form>
  );
}
