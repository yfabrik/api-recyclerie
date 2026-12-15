import { describe, expect, it } from "vitest";

import {
  arrivalCategoryStatsFilterSchema,
  arrivalFilterSchema,
} from "../src/schemas/arrivals.js";

describe("arrivalFilterSchema (GET /arrivals)", () => {
  it("reads mine from a query string, false included", () => {
    expect(arrivalFilterSchema.parse({ mine: "true" }).mine).toBe(true);
    expect(arrivalFilterSchema.parse({ mine: "false" }).mine).toBe(false);
    expect(arrivalFilterSchema.parse({}).mine).toBeUndefined();
  });

  it("refuses a mine that is not a boolean", () => {
    expect(arrivalFilterSchema.safeParse({ mine: "maybe" }).success).toBe(false);
  });

  it("keeps created_from / created_to next to date_from / date_to", () => {
    expect(
      arrivalFilterSchema.parse({
        created_from: "2026-12-09",
        created_to: "2026-12-10",
        date_from: "2026-12-01",
        date_to: "2026-12-02",
      }),
    ).toMatchObject({
      created_from: "2026-12-09",
      created_to: "2026-12-10",
      date_from: "2026-12-01",
      date_to: "2026-12-02",
    });
  });

  it("refuses a created_from that is not an ISO date", () => {
    expect(arrivalFilterSchema.safeParse({ created_from: "09/12/2026" }).success).toBe(false);
  });

  it("does not add the new filters to the category stats", () => {
    expect(
      arrivalCategoryStatsFilterSchema.parse({ mine: "true", created_from: "2026-12-09" }),
    ).not.toHaveProperty("mine");
  });
});
