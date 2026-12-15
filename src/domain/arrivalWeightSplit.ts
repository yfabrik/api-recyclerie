/**
 * Labelling an Arrival shares its weight among the Labeled items it creates
 * (docs/adr/0002 in the backend). The server writes these weights and the
 * front previews them, so both use this module.
 */

/** The most Labeled items one request may create, on the Labels page as when labelling an Arrival. */
export const MAX_LABEL_QUANTITY = 100;

const toHundredths = (kg: number) => Math.round(kg * 100);

/**
 * The largest quantity an Arrival of `totalKg` can be labelled into: no item
 * may weigh less than 0.01 kg, and no request creates more than
 * `MAX_LABEL_QUANTITY` items. 0 for no weight.
 */
export const maxQuantityForWeight = (totalKg: number): number =>
  Math.max(0, Math.min(MAX_LABEL_QUANTITY, toHundredths(totalKg)));

/**
 * The weight of each of `quantity` items sharing `totalKg`: the total divided
 * by the quantity, rounded to 0.01 kg, and the last item takes the rounding
 * remainder so the items add up to the total exactly (12.50 kg for 3 gives
 * 4.17, 4.17, 4.16).
 *
 * When rounding up would leave the last item nothing (1.50 kg for 100 items:
 * 99 × 0.02 > 1.50), every item but the last is rounded down instead.
 *
 * @throws RangeError when `quantity` is not a whole number between 1 and
 *   `maxQuantityForWeight(totalKg)`.
 */
export const splitArrivalWeight = (totalKg: number, quantity: number): number[] => {
  const max = maxQuantityForWeight(totalKg);
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > max) {
    throw new RangeError(
      `quantity must be a whole number between 1 and ${max} for ${totalKg} kg, got ${quantity}`,
    );
  }
  const total = toHundredths(totalKg);
  const rounded = Math.round(total / quantity);
  const each = rounded * (quantity - 1) < total ? rounded : Math.floor(total / quantity);
  const last = total - each * (quantity - 1);
  return [...Array.from({ length: quantity - 1 }, () => each), last].map(
    (hundredths) => hundredths / 100,
  );
};
