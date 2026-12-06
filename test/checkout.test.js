import test from "node:test";
import assert from "node:assert/strict";
import { calculateDiscountedTotal } from "../src/checkout.js";

test("applies a percentage discount to the subtotal", () => {
  assert.equal(calculateDiscountedTotal(100, 10), 90);
});

test("returns the subtotal when the discount is zero", () => {
  assert.equal(calculateDiscountedTotal(79.5, 0), 79.5);
});

test("returns zero for a full discount", () => {
  assert.equal(calculateDiscountedTotal(250, 100), 0);
});

test("rounds the result to two decimal places", () => {
  assert.equal(calculateDiscountedTotal(19.99, 15), 16.99);
});

test("rejects a negative subtotal", () => {
  assert.throws(() => calculateDiscountedTotal(-1, 10), TypeError);
});

test("rejects a discount outside the 0 to 100 range", () => {
  assert.throws(() => calculateDiscountedTotal(100, 101), RangeError);
});
