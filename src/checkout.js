export function calculateDiscountedTotal(subtotal, discountPercent = 0) {
  if (!Number.isFinite(subtotal) || subtotal < 0) {
    throw new TypeError("subtotal must be a non-negative number");
  }

  if (!Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100) {
    throw new RangeError("discountPercent must be between 0 and 100");
  }

  const total = subtotal * (1 - discountPercent / 100);
  return Math.round((total + Number.EPSILON) * 100) / 100;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const subtotal = Number(process.argv[2] ?? 100);
  const discount = Number(process.argv[3] ?? 10);
  console.log(`Total: ${calculateDiscountedTotal(subtotal, discount).toFixed(2)}`);
}
