# Vendor Detail – Backend-Managed Data Map

Component: `src/components/vendors/VendorDetail.jsx`

Only backend/CMS fields are listed. Keep UI/styling/layout unchanged; replace hardcoded `vendorData`, `vendorReviews`, `vendorProducts` with API data.

## Vendor Fields
- `id` (string | number)
- `name`
- `storeName`
- `logo` (URL)
- `coverImage` (URL)
- `rating` (number)
- `reviews` (number)
- `products` (number)
- `totalSales` (number)
- `memberSince` (string, e.g., "Jan 2020")
- `verified` (boolean)
- `onTimeDelivery` (string, e.g., "98%")
- `responseRate` (string, e.g., "98%")
- `returnRate` (string)
- `description` (string)
- `about` (string)
- `location` (string)
- `email` (string)
- `phone` (string)
- `categories`: string[]
- `badges`: string[]
- `policies`: `{ shipping: string, returns: string, warranty: string }`

## Vendor Reviews
- `vendorReviews`: array of
  - `id`
  - `user`
  - `rating` (number)
  - `date` (string)
  - `comment` (string)
  - `helpful` (number)
  - `verified` (boolean)
  - `product` (string)

## Vendor Products
- `vendorProducts`: array of
  - `id`
  - `title`
  - `price` (number)
  - `image` (URL)
  - `rating` (number)
  - `reviews` (number)
  - `inStock` (boolean)

## Tabs / Breadcrumb
- Breadcrumb uses `storeName`.
- Tabs use `products` count and `reviews` count from vendor data.

## Suggested API Endpoints
- `GET /vendors/{id}` → vendor fields above
- `GET /vendors/{id}/reviews`
- `GET /vendors/{id}/products`

## Integration Notes
- Replace `vendorData`, `vendorReviews`, `vendorProducts` with API responses.
- Keep all Tailwind classes and component structure unchanged.
- If data is missing, fallback to safe defaults to avoid blank UI.***

