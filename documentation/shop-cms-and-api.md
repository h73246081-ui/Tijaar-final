# Shop Page – Backend-Managed Data Map

Component: `src/components/shop/Shop.jsx`

Only the fields below should come from CMS/backend. UI/styling/layout remain unchanged.

## Data Sources
- Products: replace `getAllProducts()` and `subCategories` with real API data.
- Filters: populate dropdowns/lists from backend or config if desired (optional; current lists can stay static).

## Products (core payload)
- Fields per product:
  - `id` (string | number)
  - `title` (string)
  - `price` (number)
  - `originalPrice` (number, optional)
  - `image` (URL string)
  - `vendor` (string)
  - `category` (string)
  - `shipping` (string, e.g., "Free Shipping")
  - `rating` (number, e.g., 4.5)
  - `reviews` (number)
  - `inStock` (boolean)
  - `condition` (string: "New" | "Refurbished" | "Pre-owned" | etc.)
  - `tags` (string[], optional)

## Filters (optional dynamic)
- Sort options: list of strings
- Conditions: list of strings
- Delivery options: list of strings
- Stock statuses: list of strings
- Ratings: list of strings
- Price ranges: array of `{ label, min, max }`

## Suggested API Shape
- `GET /products` with query params:
  - `search`
  - `category`
  - `min_price`, `max_price`
  - `condition`
  - `delivery`
  - `stock`
  - `rating`
  - `sort` (e.g., newest, price_low_high, price_high_low, rating, popular)
  - pagination (optional)
- Response:
```json
{
  "data": [
    {
      "id": "123",
      "title": "Product name",
      "price": 199.99,
      "originalPrice": 249.99,
      "image": "https://cdn/.../image.jpg",
      "vendor": "TechStore Pro",
      "category": "Electronics",
      "shipping": "Free Shipping",
      "rating": 4.6,
      "reviews": 120,
      "inStock": true,
      "condition": "New",
      "tags": ["featured", "sale"]
    }
  ],
  "meta": { "total": 1200 }
}
```

## Integration Notes
- Replace static `getAllProducts()` and `subCategories` usage with API data while keeping the UI and component logic intact.
- If backend supplies filter options, plug them into the existing filter lists; otherwise keep current static lists as defaults.
- Preserve all Tailwind classes, animations, and layout. Only swap data source.***

