import { describe, expect, it } from "vitest";

import {
  MAX_LABEL_QUANTITY,
  maxQuantityForWeight,
  splitArrivalWeight,
} from "../src/domain/arrivalWeightSplit.js";

const sumInHundredths = (weights: number[]) =>
  weights.reduce((sum, weight) => sum + Math.round(weight * 100), 0);

describe("splitArrivalWeight", () => {
  it("rounds to 0.01 kg and gives the remainder to the last item", () => {
    expect(splitArrivalWeight(12.5, 3)).toEqual([4.17, 4.17, 4.16]);
  });

  it("splits evenly when the weight divides", () => {
    expect(splitArrivalWeight(10, 4)).toEqual([2.5, 2.5, 2.5, 2.5]);
  });

  it("gives the whole weight to a single item", () => {
    expect(splitArrivalWeight(12.5, 1)).toEqual([12.5]);
  });

  it("always adds up to the total, and no item weighs less than 0.01 kg", () => {
    for (const total of [0.01, 0.05, 0.1, 1, 1.5, 2.37, 12.5, 99.99, 1000]) {
      for (let quantity = 1; quantity <= maxQuantityForWeight(total); quantity++) {
        const weights = splitArrivalWeight(total, quantity);
        expect(weights).toHaveLength(quantity);
        expect(sumInHundredths(weights)).toBe(Math.round(total * 100));
        expect(Math.min(...weights)).toBeGreaterThanOrEqual(0.01);
      }
    }
  });

  it("rounds down when rounding up would leave the last item nothing (1.50 kg for 100 items)", () => {
    const weights = splitArrivalWeight(1.5, 100);
    expect(weights.slice(0, 99).every((weight) => weight === 0.01)).toBe(true);
    expect(weights[99]).toBe(0.51);
  });

  it("refuses a quantity the weight cannot cover", () => {
    expect(() => splitArrivalWeight(0.05, 6)).toThrow(RangeError);
    expect(() => splitArrivalWeight(10, 0)).toThrow(RangeError);
    expect(() => splitArrivalWeight(10, 1.5)).toThrow(RangeError);
    expect(() => splitArrivalWeight(1000, MAX_LABEL_QUANTITY + 1)).toThrow(RangeError);
  });
});

describe("maxQuantityForWeight", () => {
  it("is the weight in hundredths of a kg when that is under 100", () => {
    expect(maxQuantityForWeight(0.05)).toBe(5);
    expect(maxQuantityForWeight(0.99)).toBe(99);
  });

  it("is 100 otherwise", () => {
    expect(MAX_LABEL_QUANTITY).toBe(100);
    expect(maxQuantityForWeight(1)).toBe(100);
    expect(maxQuantityForWeight(12.5)).toBe(100);
  });

  it("is 0 for no weight", () => {
    expect(maxQuantityForWeight(0)).toBe(0);
  });
});
