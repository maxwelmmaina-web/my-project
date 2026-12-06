const { test } = require('node:test');
const assert = require('node:assert/strict');
const { calculateQuote } = require('../quote.js');
const line = (rate, frequency = 'once', quantity = 1) => ({ rate, frequency, quantity });
test('school website example with monthly work', () => {
  assert.deepEqual(calculateQuote([line(20000), line(1500, 'monthly', 2)], 50),
    { setup: 20000, monthly: 3000, deposit: 10000, balance: 10000, year: 56000 });
});
test('rounds half a shilling once and preserves the balance', () => {
  const q = calculateQuote([line(101)], 50);
  assert.equal(q.deposit, 51);
  assert.equal(q.balance, 50);
});
test('monthly-only service has no deposit', () => {
  assert.equal(calculateQuote([line(400, 'monthly')], 100).deposit, 0);
});
test('allows both zero and full deposits', () => {
  for (const p of [0, 100]) assert.equal(calculateQuote([line(100)], p).deposit, p);
});
test('rejects incomplete or invalid input', () => {
  for (const items of [[], [line(-1)], [line(5, 'weekly')], [line(5, 'once', 1.5)], [line(NaN)]]) {
    assert.throws(() => calculateQuote(items, 50));
  }
  assert.throws(() => calculateQuote([line(100)], 101));
});
