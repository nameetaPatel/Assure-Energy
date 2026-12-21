# Assure Energy System — Next.js website

## Run it

1. Install Node.js 20 or newer (https://nodejs.org).
2. Copy your photos into `public/img/` (the logo is already there):
   `hero1.jpg, installers.jpg, sunflower.jpg, aerial.jpg, field.jpg, farm.jpg, rooftop.jpg, pergola.jpg, patio.jpg, carport.jpg, sky.jpg, banner.jpg`
3. In this folder run:

```
npm install
npm run dev
```

4. Open http://localhost:3000

For the live site: `npm run build` then `npm start` (or deploy the folder to Vercel).

## Pages

| URL | Page |
|---|---|
| `/` | Home |
| `/about-us` | About |
| `/services` | All services |
| `/services/[slug]` | One page per service (6) |
| `/products` | All products and solar structures |
| `/products/[slug]` | One page per product (10) |
| `/gallery` | Gallery with filters and lightbox |
| `/blogs`, `/blogs/[slug]` | Blog list and articles |
| `/contact-us` | Contact, locations, form, map |

## Edit content

All text lives in **`data/site.js`**. Add an item to `SERVICES`, `PRODUCTS` or `POSTS`
and its page, menu link, footer link and sitemap entry are created automatically.

## Before going live

- Replace the sample reviews in `TESTIMONIALS` (data/site.js).
- Add your real social media links in `SITE.social`.
- Connect the contact form in `components/ContactForm.jsx` to your email service.
