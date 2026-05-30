export function formatINR(rupees: number): string {
  return `₹${rupees.toLocaleString("en-IN")}`;
}
