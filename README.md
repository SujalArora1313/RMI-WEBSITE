# RMI Machines International – Website

Next.js 15 · React 19 · JavaScript (no TypeScript) · CSS Modules (har page/component ka apna CSS)

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Folder structure
```
app/
  layout.js            fonts, navbar, footer, floating buttons
  globals.css          sirf colors + buttons + reset
  page.js              Home           + home.module.css
  about/               page.js        + about.module.css
  products/            page.js        + products.module.css
  gallery/             page.js
  contact/             page.js        + contact.module.css
  sitemap.js  robots.js  not-found.js
components/            Navbar, Footer, PageBanner, AboutSection, ProductGrid,
                       GalleryGrid, WhyUs, ContactForm, FloatingButtons, CtaStrip ...
                       (har component ke saath uski .module.css)
data/site.js           phone, email, address, products, gallery, social links
public/images/         page backgrounds, logo, and local product photos
```

## Kya kahan badalna hai
- Phone / email / address / WhatsApp number / products / social links: `data/site.js`
- Colors: `app/globals.css` (top me `--red`)
- Social links (Instagram / Facebook / X): `SOCIALS` in `data/site.js` me apne asli profile URL daalo.

## Zaroori
1. Product photos `public/images/products/` me hain; product details and image paths are configured in `data/site.js`.
2. `public/images/logo.png` mockup se crop kiya hua hai. Asli high-quality logo hai to isi naam se replace kar do.
3. `.env.local` me `NEXT_PUBLIC_SITE_URL=https://your-domain.com` set karo (sitemap/SEO ke liye).
