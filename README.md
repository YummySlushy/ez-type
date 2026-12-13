# EZ Type

A public storefront for EZ Type, built as a static website for GitHub Pages.

## Publish

1. Open **Settings > Pages**.
2. Set **Source** to **Deploy from a branch**.
3. Select the `main` branch and `/ (root)` folder.
4. Save. GitHub will publish the site at `https://yummyslushy.github.io/ez-type/`.

## Add Stripe checkout

Create a Stripe Payment Link in your Stripe Dashboard, then set `STRIPE_PAYMENT_LINK` in `script.js`.

```js
const STRIPE_PAYMENT_LINK = "https://buy.stripe.com/your-link";
```

## Secure download delivery

GitHub Pages is public hosting and cannot securely hold a paid application's download behind a login. Do not upload the application file to this repository.

Use Stripe Checkout plus a server or service that verifies payment and sends a private, expiring download link after purchase. Stripe Checkout can deliver a customer email containing a hosted link, or a secure backend can fulfill the purchase by checkout session ID.
