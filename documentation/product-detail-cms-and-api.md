# Product Detail – Backend-Managed Data Map

Component: `src/components/productdetail/ProductDetail.jsx`

Only backend/CMS data fields are listed. UI/styling/layout must remain unchanged. Use `multivendoruser` cookie for auth; do not alter axios logic.

## Core Product Fields
- `id` (string | number)
- `title` (string)
- `price` (number)
- `originalPrice` (number, optional)
- `condition` (string)
- `category` (string)
- `subcategory` (string)
- `brand` (string)
- `sku` (string)
- `stock` (number)
- `inStock` (boolean)
- `listedDate` (string, e.g., “3 days ago”)
- `views` (number)
- `favorites` (number)
- `currentViewers` (number)
- `rating` (number)
- `reviews` (number)
- `sold` (number)
- `description` (string, multiline allowed)
- `tags` (string[])
- `images`: string[] (URLs)

## Specifications
- `specifications`: array of `{ label: string, value: string }`

## Features
- `features`: string[]

## Shipping / Warranty
- `shipping`: `{ freeShipping: boolean, estimatedDelivery: string, shipsFrom: string, returnPolicy: string, warranty: string }`

## Vendor Info
- `vendor`: `{ name, storeName, memberSince, totalProducts, responseRate, responseTime, verified (bool), phone, email, rating, reviews, onTimeDelivery, returnRate, storeRating }`

## Variants
- `variants`: `{ color?: string[], size?: string[], storage?: string[], material?: string[] }`

## Price History (optional)
- `priceHistory`: array of `{ date: string, price: number }`

## Reviews
- `reviews`: array of `{ id, user, rating, date, comment, helpful, verified }`

## Questions & Answers
- `questions`: array of `{ id, user, date, question, answer (string|null), answered (bool) }`

## Similar Products
- `similarProducts`: array of `{ id, title, price, image, vendor, rating, reviews }`

## Vendor Other Products
- `vendorOtherProducts`: array of `{ id, title, price, image, rating, reviews }`

## Shopping Tips (optional static copy)
- `shoppingTips`: string[]

## Actions / Stats (display)
- Uses product data above for stats (views, favorites, currentViewers, sold, listedDate, SKU).

## Media
- `images`: string[] for gallery and thumbs (currently sample-image.webp). Replace with real URLs.
- Video: currently placeholder; if backend provides video URL, surface it in the modal.

## Suggested API Endpoints (example)
- `GET /products/{id}` → full payload containing all fields above plus vendor info, reviews, questions, similarProducts, vendorOtherProducts, variants, priceHistory.
- `GET /products/{id}/reviews` (optional if separate).
- `GET /products/{id}/questions` (optional if separate).
- `GET /products/{id}/similar` (optional if separate).
- `GET /vendors/{vendorId}/products` (for vendorOtherProducts).

## Integration Notes
- Replace the hardcoded `productData`, `productImages`, `reviews`, `questions`, `similarProducts`, `vendorOtherProducts`, `priceHistory`, `shoppingTips` with backend data while keeping all JSX/Tailwind/animations intact.
- Keep axios interceptors, cookie auth, and context providers unchanged; only swap data source.
- Breadcrumbs use `category`/`subcategory`/`title` from product data.
- Variants are rendered conditionally: provide arrays or omit keys to hide sections.
- If data is missing, fallback to safe defaults to avoid blank UI (e.g., empty arrays).***

