// Images are picked up AUTOMATICALLY from these folders (jpg, jpeg, png, webp):
//   src/assets/cakes/   -> Our Creations gallery (sorted by file name: 01.jpg, 02.jpg …)
//   src/assets/cards/   -> creations.jpg, order.jpg, reviews.jpg (home cards) + order-side.jpg (order page)
//   src/assets/scenes/  -> optional photo backdrops: storefront.jpg, interior.jpg
const load = (g) => Object.fromEntries(Object.entries(g).map(([k, v]) => [k.split('/').pop().replace(/\.\w+$/, ''), v]))
export const cakes = Object.entries(import.meta.glob('../assets/cakes/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, query: '?url', import: 'default' }))
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true })).map(([, src], i) => ({ id: i, src, alt: `Custom cake ${i + 1}` }))
export const cards = load(import.meta.glob('../assets/cards/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, query: '?url', import: 'default' }))
export const scenes = load(import.meta.glob('../assets/scenes/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, query: '?url', import: 'default' }))
