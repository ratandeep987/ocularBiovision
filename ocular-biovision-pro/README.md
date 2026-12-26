# Ocular Biovision website (Next.js, "Clinical Blue" theme)

Run:    npm install && npm run dev      -> http://localhost:3000
Build:  npm run build                   -> static site in /out
Deploy: Netlify (netlify.toml included): build = npm run build, publish = out

## Where to edit
- lib/site.js : phone, WhatsApp number, email, address, categories, products and their descriptions
- Product photos: save in /public/products/ then set image: '/products/name.jpg' for that product
- Please have a medical/regulatory person review product descriptions and the About page text before going live.

The earlier playful theme is kept separately (ocular-biovision-nextjs.zip / ocular-biovision.html).
