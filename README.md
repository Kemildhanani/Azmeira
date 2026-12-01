# Azmeira frontend demo

A responsive premium imitation-jewellery storefront built as a frontend-only React demonstration.

## What is included

- 50 supplied catalogue entries, centrally enriched with demonstration fields
- Theme variables in `src/styles/theme.css`
- Configurable brand, announcement and contact details in `src/config/brand.config.ts`
- Configurable shipping and coupon rules in `src/config/store.config.ts`
- Local persisted cart and wishlist using Zustand + LocalStorage
- Search, category/collection browsing, filters, sorting, pagination and quick view
- Product detail, stock-safe quantity selection and image fallback
- Mock checkout and local-only demo confirmation
- Responsive views for small mobile through desktop
- Netlify SPA redirect configuration and search indexing protection

## Run locally

```bash
npm install
npm run dev
```

Build the production bundle with:

```bash
npm run build
npm run preview
```

## Netlify

Push the project to a Git provider, create a new Netlify site, and use these settings:

- Build command: `npm run build`
- Publish directory: `dist`

The included `netlify.toml` preserves direct navigation to all React routes.

## Important demonstration notices

This app is not a live shop. Prices, inventory, offers, customer details, shipping, product claims and orders are fictional. Checkout does not transmit or collect payment data.

The supplied product image source URLs are preserved in `src/data/products.json` and surfaced at **Image Credits**. Every supplied record asks users to check its original source page before public use, so images must be individually cleared for commercial licensing before any real release. A local Azmeira fallback illustration is used when an image cannot load.

