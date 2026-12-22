# The Manesmith

Website for **The Manesmith: Luxury Protective Hairstyling** (801 North Central Ave, Hapeville, GA).

## Files
- `index.html`: page structure and copy
- `styles.css`: black / gold / cream theme
- `script.js`: **all prices live here** (`MENU`, `EXTRAS`, `ADDONS`, `REVIEWS`). Change a number and the price list, extras cards and booking estimator update automatically.
- `hero3d.js`: the 3D gold knot in the hero (Three.js, loaded from a CDN)
- `pictures/`: photos and the printable price sheet

## Booking requests
The booking form sends requests by email through [Web3Forms](https://web3forms.com) using the access key in `index.html`.

## Deposits (Stripe)
Deposits are paid through a Stripe **Payment Link**, so no server or secret keys are needed.
1. In the Stripe dashboard, create a Payment Link for a one-time $30 "Booking Deposit".
2. Paste the link (it starts with `https://buy.stripe.com/`) into `stripe-config.js`.

The "Pay Deposit" button shows in the Booking Policy box and after a booking request is sent. Until a link is set, it opens `payment.html`, which asks customers to call or text. Once it is set, the button goes straight to Stripe checkout (with the customer's email prefilled), and `payment.html` forwards there too.
