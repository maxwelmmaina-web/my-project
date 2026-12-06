# KES Quote Sheet

An offline quote calculator for freelancers pricing websites and other services in Kenyan shillings. Build an itemised quote that separates one-time work from monthly support, then print it or save it as a PDF.

## Try it

Download the repository as a ZIP, extract it and open `index.html` in a browser. No account, installation or internet connection is required. Choose **Load example** to explore a fictional school website quote, or enter your own services. Use **Print / save PDF** to keep the result. Reloading the page clears your entries.

| Fictional example | Amount |
| --- | ---: |
| Website build | KES 20,000 |
| Monthly updates (2 × KES 1,500) | KES 3,000/month |
| 50% deposit on one-time work | KES 10,000 |
| One-time balance due on delivery | KES 10,000 |
| First year including 12 months of updates | KES 56,000 |

Rates in the example are illustrative. Enter whole-shilling prices. The calculator rounds the deposit to the nearest shilling, subtracts it from the one-time balance and displays recurring charges separately. It does not calculate taxes.

## Development

The interface uses plain HTML, CSS and JavaScript. Calculation logic lives in `quote.js`. With Node.js 18 or later, run `node --test tests/quote.test.js` from the repository root.

A useful first contribution is a small reproducible case where the printed quote or calculation differs from what you expect. Include fictional inputs, the expected result, and your browser if it affects printing.
