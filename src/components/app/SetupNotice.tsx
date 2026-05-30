export function SetupNotice() {
  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-dashed border-saffron/50 bg-saffron/5 p-6 text-center">
      <h2 className="font-display text-xl text-ink">Almost there</h2>
      <p className="mt-2 text-sm text-ink-soft">
        Connect a Supabase project to load chefs and take orders. Add{" "}
        <code className="rounded bg-cream-deep px-1.5 py-0.5 text-xs">
          NEXT_PUBLIC_SUPABASE_URL
        </code>{" "}
        and{" "}
        <code className="rounded bg-cream-deep px-1.5 py-0.5 text-xs">
          NEXT_PUBLIC_SUPABASE_ANON_KEY
        </code>{" "}
        to <code className="text-xs">.env.local</code>, then run the migration
        in <code className="text-xs">supabase/migrations/0001_init.sql</code>.
      </p>
    </div>
  );
}
