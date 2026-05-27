// Placeholder. Will be fleshed out in the Footer section task.
export function SiteFooter() {
  return (
    <footer className="border-t border-paper-border/60 mt-24">
      <div className="max-w-6xl mx-auto px-5 md:px-10 py-10 text-sm text-ink-soft flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-ink text-cream flex items-center justify-center">
            <span className="font-display text-xs font-semibold leading-none translate-y-[1px]">
              g
            </span>
          </div>
          <span>GharSe · Home-cooked meals, delivered daily</span>
        </div>
        <span className="text-xs">© {new Date().getFullYear()} GharSe</span>
      </div>
    </footer>
  );
}
