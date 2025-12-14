# Vendors List – Backend-Managed Data Map

Component: `src/components/vendors/VendorsList.jsx`

Only backend/CMS fields are listed. Keep UI/styling/layout unchanged; replace the hardcoded `vendors` array with API data.

## Vendor Fields
- `id` (string | number)
- `name`
- `storeName`
- `logo` (URL)
- `rating` (number)
- `reviews` (number)
- `products` (number)
- `totalSales` (number)
- `memberSince` (string, e.g., "Jan 2020")
- `verified` (boolean)
- `onTimeDelivery` (string, e.g., "98%")
- `responseRate` (string, e.g., "98%")
- `description` (string)
- `categories`: string[]
- `badges`: string[]

## Optional Filters/Sort (if provided by backend; otherwise keep current static lists)
- Sort options: `rating`, `products`, `sales`
- Search: filter by storeName/name/categories

## Suggested API
- `GET /vendors` with query params:
  - `search`
  - `sort` (rating | products | sales)
  - pagination (optional)
- Response:
```json
{
  "data": [
    {
      "id": 1,
      "name": "TechStore Pro",
      "storeName": "TechStore Pro Official",
      "logo": "https://cdn/.../logo.png",
      "rating": 4.9,
      "reviews": 1247,
      "products": 1250,
      "totalSales": 15000,
      "memberSince": "Jan 2020",
      "verified": true,
      "onTimeDelivery": "98%",
      "responseRate": "98%",
      "description": "Your trusted source for premium electronics...",
      "categories": ["Electronics", "Gadgets", "Accessories"],
      "badges": ["Top Seller", "Verified", "Fast Shipping"]
    }
  ],
  "meta": { "total": 200 }
}
```

## Integration Notes
- Swap the static `vendors` array with API data; keep all Tailwind classes and layout intact.
- Breadcrumb/title ("Home", "Vendors") can stay static; may be made dynamic later if desired.
- If backend filters are not provided, keep existing filter/sort UI static as defaults.***

