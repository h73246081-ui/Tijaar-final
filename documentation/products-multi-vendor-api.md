# Products & Categories API (Multi-Vendor) – Backend Contract

Design the Laravel backend to support multi-vendor listings with categories, subcategories, brands, and product variants. Frontend uses Axios (cookies) + TanStack Query; expects Laravel-style responses (`message`, `errors`, status codes). All endpoints are cookie-authenticated; no manual bearer token.

## Entities
- Category: top-level grouping (e.g., Electronics)
- Subcategory: child of category (e.g., Mobile Phones)
- Brand: vendor-agnostic brand (e.g., Apple)
- Product: belongs to a vendor, category, subcategory, brand; can have multiple variants and media
- Variant: child of product; supports SKU, price, stock, options (size/color/etc.)
- Media: images per product/variant

## Categories
- `GET /categories` → list
- `POST /categories` (admin) → create
- `GET /categories/{id}` → show
- `PUT /categories/{id}` (admin) → update
- `DELETE /categories/{id}` (admin) → delete
- `GET /categories/{id}/subcategories` → list subcategories

Payload (create/update):
```json
{ "name": "Electronics", "slug": "electronics", "description": "Optional", "is_active": true }
```

## Subcategories
- `POST /subcategories` (admin) → create (body includes category_id)
- `GET /subcategories/{id}` → show
- `PUT /subcategories/{id}` (admin) → update
- `DELETE /subcategories/{id}` (admin) → delete

Payload:
```json
{ "name": "Mobile Phones", "slug": "mobile-phones", "category_id": 1, "description": "Optional", "is_active": true }
```

## Brands
- `GET /brands` → list (filter by category/subcategory optional)
- `POST /brands` (admin) → create
- `GET /brands/{id}` → show
- `PUT /brands/{id}` (admin) → update
- `DELETE /brands/{id}` (admin) → delete

Payload:
```json
{ "name": "Apple", "slug": "apple", "description": "Optional", "is_active": true }
```

## Products (Multi-Vendor)
- `GET /products` → list with filters:
  - `category_id`, `subcategory_id`, `brand_id`, `vendor_id`
  - `search`, `min_price`, `max_price`, `sort` (price_asc/desc, newest, popular)
  - pagination (`page`, `per_page`)
- `POST /products` (vendor/admin) → create
- `GET /products/{id}` → show (include variants, media)
- `PUT /products/{id}` (owner vendor/admin) → update
- `DELETE /products/{id}` (owner vendor/admin) → delete (soft delete recommended)

Create/Update payload:
```json
{
  "title": "iPhone 15 Pro",
  "slug": "iphone-15-pro",
  "description": "Long description",
  "short_description": "Short blurb",
  "category_id": 1,
  "subcategory_id": 2,
  "brand_id": 3,
  "price": 1299.00,            // base/default price
  "compare_at_price": 1399.00, // optional
  "status": "published",       // draft | published
  "is_featured": true,
  "tags": ["smartphone", "flagship"],
  "media": [
    { "url": "https://cdn/img1.jpg", "alt": "Front" },
    { "url": "https://cdn/img2.jpg", "alt": "Back" }
  ],
  "variants": [
    {
      "sku": "IP15P-256-BLK",
      "options": { "storage": "256GB", "color": "Black" },
      "price": 1299.00,
      "compare_at_price": 1399.00,
      "stock": 25,
      "barcode": "1234567890123",
      "weight": 0.5,
      "images": ["https://cdn/variant1.jpg"]
    }
  ],
  "attributes": { "warranty": "1 year", "origin": "USA" }
}
```

Response (show):
```json
{
  "id": 10,
  "title": "iPhone 15 Pro",
  "slug": "iphone-15-pro",
  "description": "...",
  "short_description": "...",
  "category_id": 1,
  "subcategory_id": 2,
  "brand_id": 3,
  "vendor_id": 5,
  "price": 1299.00,
  "compare_at_price": 1399.00,
  "status": "published",
  "is_featured": true,
  "tags": ["smartphone", "flagship"],
  "media": [{ "url": "...", "alt": "..." }],
  "variants": [
    {
      "id": 101,
      "sku": "IP15P-256-BLK",
      "options": { "storage": "256GB", "color": "Black" },
      "price": 1299.00,
      "compare_at_price": 1399.00,
      "stock": 25,
      "barcode": "1234567890123",
      "weight": 0.5,
      "images": ["https://cdn/variant1.jpg"]
    }
  ],
  "attributes": { "warranty": "1 year", "origin": "USA" },
  "vendor": { "id": 5, "name": "TechStore Pro" },
  "brand": { "id": 3, "name": "Apple" },
  "category": { "id": 1, "name": "Electronics" },
  "subcategory": { "id": 2, "name": "Mobile Phones" },
  "created_at": "2025-01-10T12:00:00Z",
  "updated_at": "2025-01-11T09:00:00Z"
}
```

## Product Variants (direct management)
- `POST /products/{product}/variants` (owner/admin)
- `PUT /products/{product}/variants/{variant}` (owner/admin)
- `DELETE /products/{product}/variants/{variant}` (owner/admin)

Variant payload:
```json
{ "sku": "SKU-1", "options": { "size": "M", "color": "Red" }, "price": 49.99, "compare_at_price": 59.99, "stock": 100, "barcode": null, "weight": 0.2, "images": [] }
```

## Product Media
- `POST /products/{product}/media` → add media
- `DELETE /products/{product}/media/{mediaId}` → remove media

Payload:
```json
{ "url": "https://cdn/img.jpg", "alt": "Alt text" }
```

## Inventory & Status
- Stock tracked per variant; if no variants, use product-level stock fields (optional)
- Status: `draft`, `published`; drafts not shown publicly
- Soft delete products/variants to allow restore

## Vendor Ownership & Roles
- Vendors can CRUD only their own products/variants/media
- Admin can CRUD all
- `vendor_id` inferred from authenticated vendor user (do not trust payload)

## Filters & Sorting (frontend expects)
- Filters: category, subcategory, brand, vendor, tags, price range, search
- Sort: `newest`, `price_asc`, `price_desc`, `popular`
- Pagination metadata: `meta: { current_page, per_page, total, last_page }`

## Validation (Laravel error bag, 422)
- Examples:
```json
{ "message": "The given data was invalid.", "errors": { "title": ["The title field is required."], "price": ["The price must be numeric."] } }
```

## Authorization Failures
- `401` unauthenticated → `{ "message": "Unauthenticated." }`
- `403` forbidden (wrong vendor) → `{ "message": "Forbidden." }`

## Recommended Slugs & Uniqueness
- Slug unique per product; auto-generate from title if missing
- Variant SKU unique per product (or global if needed)

## Integration Notes (Frontend)
- Axios already uses cookies; no auth header
- On 401, frontend logs out automatically
- Validation errors surface via Snackbar
- Services in `src/services/productsService.js` expect:
  - `GET /products` (list)
  - `GET /products/{id}` (detail)
  - `POST /products`
  - `PUT /products/{id}`
  - `DELETE /products/{id}`
  - `GET /products/{id}/reviews` (optional, already stubbed)


