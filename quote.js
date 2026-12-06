/* Amounts are whole Kenyan shillings. Round once, when splitting a payment. */
function calculateQuote(items, percent) {
  if (!Array.isArray(items) || !items.length) throw new Error('Add at least one service.');
  const whole = (n, min, max) => Number.isSafeInteger(n) && n >= min && n <= max;
  if (!whole(percent, 0, 100)) throw new Error('Enter a deposit from 0 to 100%.');
  let setup = 0;
  let monthly = 0;
  for (const item of items) {
    if (!item || !['once', 'monthly'].includes(item.frequency) ||
        !whole(item.quantity, 1, 999) || !whole(item.rate, 0, 9999999)) {
      throw new Error('Check each quantity, price and billing period.');
    }
    const amount = item.quantity * item.rate;
    if (item.frequency === 'once') setup += amount;
    else monthly += amount;
  }
  if (!Number.isSafeInteger(setup * 100) || !Number.isSafeInteger(monthly * 12 + setup)) {
    throw new Error('Quote total exceeds the supported range.');
  }
  const deposit = Math.round(setup * percent / 100);
  return { setup, monthly, deposit, balance: setup - deposit, year: setup + 12 * monthly };
}
if (typeof module !== 'undefined') module.exports = { calculateQuote };
