# Morya Beauty Centre

A static site for the ladies’ beauty centre in Warehouses Land, Sharjah.

## Pages

- `about.html`
- `contact.html`
- `faq.html`
- `index.html`
- `inspiration.html`
- `process.html`
- `products.html`
- `services/bridal.html`
- `services/colour.html`
- `services/facials.html`
- `services/hair.html`
- `services/nails.html`
- `services/threading.html`
- `services.html`

Vercel serves `404.html` for missing routes. The sitemap lists the 14 content pages.

## Deployment

Import the repository into Vercel with the Other framework preset. Use the repository root, leave the install and build commands empty, and use `.` for the output directory.

The site origin is https://morya-beauty-centre.vercel.app/. When the domain changes, run this command from the repository root and redeploy.

```sh
node scripts/set-site-url.mjs https://real-domain
```

This updates canonical and social metadata, the sitemap, robots.txt and this README. Running it again for the same origin leaves the files unchanged.

## Mobile loading

Each photograph uses responsive WebP variants with srcset, sizes, width, height and alt text. Hero preloads match the displayed image and use high fetch priority. Images below the hero load lazily and decode asynchronously. A single stylesheet serves the layout and declares self-hosted WOFF2 fonts with font-display swap. The shared JavaScript is deferred. Use a fresh filename when replacing an immutable cached image or font.

## Owner checks

The owner still needs to confirm WhatsApp on **052 920 8333**. The **4.8** rating was read live from Google Maps on 10 Dec 2026 and appears without a review count. Photos labelled “Style inspiration” are visual references, not the client’s work.
