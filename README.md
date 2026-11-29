# Sweet Haven – Custom Cakes

## 1. Install
Requires Node.js 18+.  `npm install`
## 2. Run locally
`npm run dev` → open the printed address (usually http://localhost:5173).  Production build: `npm run build` (output in `dist/`).
## 3. Add your cake photos
Drop images (jpg / jpeg / png / webp) into **`src/assets/cakes/`**. Name them `01.jpg`, `02.jpg`… — they appear in that order automatically (the "image list" is built from the folder). Delete or replace files to change the gallery. Empty folder = friendly empty state, no fake photos.
Other optional images (folder **`src/assets/cards/`**): `creations.jpg`, `order.jpg`, `reviews.jpg` (the 3 home cards) and `order-side.jpg` (order page).
Optional photo backdrops (**`src/assets/scenes/`**): `storefront.jpg` and `interior.jpg` replace the built-in illustrated storefront/interior.
## 4. WhatsApp number
`src/config/siteConfig.js` → `WHATSAPP_NUMBER` (digits only with country code, e.g. `919876543210`). Until set, the button validates the form but tells the visitor ordering isn't live; it never claims an order was sent. Note: WhatsApp links can't attach images, so a chosen reference image is mentioned in the message and the customer sends it in the chat.
## 5. Contact details & reviews
Same file: `CONTACT` (phone, WhatsApp, Instagram, email, address, hours), `OPTIONS` (dropdown choices) and `REVIEWS` (replace the sample placeholders; optional `photo`).
