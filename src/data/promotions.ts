// Site-wide promotion settings, shared by the Next.js site and the Shopify theme.
// See docs/promotions.md for how to change or roll back each part.

/**
 * Temporary price increase on the base (size) price of every blind.
 * 1.25 means a 20% off code brings the base price back to the old price
 * (x 1.25 x 0.8 = x 1). Extras such as motors and brackets are not increased.
 *
 * Roll back: set to 1, deploy the site and run the Shopify price sync
 * (docs/promotions.md). Keep the value on one line: the Shopify scripts read it.
 */
export const BASE_PRICE_MULTIPLIER: number = 1.25;

/** Applies the temporary increase to a base price, rounded to the penny. */
export function upliftBasePrice(price: number): number {
  if (BASE_PRICE_MULTIPLIER === 1) return price;
  return Math.round((price * BASE_PRICE_MULTIPLIER + Number.EPSILON) * 100) / 100;
}

export const CHRISTMAS_COUPON = { code: 'XMASOFF', percentOff: 20 } as const;

// Keep previously offered seasonal codes mutually exclusive when entered in a cart.
const SEASONAL_COUPON_CODES = [CHRISTMAS_COUPON.code, 'BOXOFF', 'NEWYROFF'];

export const CHRISTMAS_PROMOTION: { enabled: boolean; name: string; headline: string } = {
  enabled: true,
  name: 'Christmas Sale',
  headline: 'Up to 60% off',
};

/** Scrolling notice above the announcement bar. Turn off once the dates have passed. */
export const DELIVERY_NOTICE: { enabled: boolean; message: string } = {
  enabled: true,
  message: 'All blinds ordered from 12th December will be delivered between 7th and 12th January.',
};

/** Recognise the retired code in existing carts and direct discount requests. */
export function isRetiredPromoCode(code: string): boolean {
  return code.trim().toUpperCase() === 'BLKFRIDAY60';
}

/** Price for the selected blind with one promotional code, rounded to pennies. */
export function getPromoPrice(price: number, percentOff: number): number {
  return Math.round((price * (1 - percentOff / 100) + Number.EPSILON) * 100) / 100;
}

/**
 * Newsletter signup code, shown after signing up (popup and home page form).
 * In Shopify it is limited to email subscribers and can combine with a seasonal code.
 * Keep the value on one line: the Shopify build reads it.
 */
export const NEWSLETTER_DISCOUNT_CODE = 'SUBSCRIBE15';
export const NEWSLETTER_PERCENT_OFF = 15;

/** Seconds before the signup popup opens. */
export const SIGNUP_POPUP_DELAY_SECONDS = 5;

/** After the popup is closed, wait this many days before showing it again. */
export const SIGNUP_POPUP_SNOOZE_DAYS = 7;

export function isPromoCode(code: string): boolean {
  return SEASONAL_COUPON_CODES.includes(code.trim().toUpperCase());
}
