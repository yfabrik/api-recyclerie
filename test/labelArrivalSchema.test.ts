import { describe, expect, it } from "vitest";

import { labelArrivalDataSchema } from "../src/schemas/items.js";

describe("labelArrivalDataSchema (POST /arrivals/:id/labeled-items)", () => {
  it("keeps the fields of the labelling dialog", () => {
    expect(
      labelArrivalDataSchema.parse({
        category_id: "3",
        subcategory_id: 4,
        price: "2.5",
        quantity: "3",
        condition_state: "good",
        description: "Lot de bols",
      }),
    ).toEqual({
      category_id: 3,
      subcategory_id: 4,
      price: 2.5,
      quantity: 3,
      condition_state: "good",
      description: "Lot de bols",
    });
  });

  it("drops a weight: the server splits the Arrival's own", () => {
    const parsed = labelArrivalDataSchema.parse({ category_id: 1, price: 1, weight: 99 });
    expect(parsed).not.toHaveProperty("weight");
  });

  it("drops an arrival_id: the Arrival comes from the path", () => {
    const parsed = labelArrivalDataSchema.parse({ category_id: 1, price: 1, arrival_id: 7 });
    expect(parsed).not.toHaveProperty("arrival_id");
  });

  it("defaults to one item and caps the quantity at 100", () => {
    expect(labelArrivalDataSchema.parse({ category_id: 1, price: 1 }).quantity).toBe(1);
    expect(labelArrivalDataSchema.safeParse({ category_id: 1, price: 1, quantity: 101 }).success).toBe(false);
  });
});
