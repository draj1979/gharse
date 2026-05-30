export function VegDot({ veg }: { veg: boolean }) {
  const color = veg ? "border-leaf text-leaf" : "border-terracotta text-terracotta";
  return (
    <span
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
      className={`inline-grid size-3.5 place-items-center rounded-sm border ${color}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
    </span>
  );
}
