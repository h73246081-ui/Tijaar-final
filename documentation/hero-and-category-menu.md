# Hero Section & Category Mega Menu – CMS Contracts

Use these payload shapes so backend/CMS can supply dynamic content without changing the frontend layout or styling. All fields are read-only to the frontend; missing fields should fall back to current defaults.

## Hero Section (`src/components/home/hero/Hero.jsx`)
- `background`: `{ imageUrl }` (hero background)
- `badge`: `{ text, iconKey? }` (e.g., "#1 Multi-Vendor Marketplace")
- `headline`: `{ primaryLine, highlightLine }` (maps to "Shop from" + "Verified Vendors")
- `description`: string (short paragraph under headline)
- `search`: `{ placeholder, categories: [{ value, label }] }`
- `ctaSearch`: `{ label }` (e.g., "Search")
- `categories`: array of cards:
  - `{ name, countLabel, link, iconKey }`  
    - iconKey examples: `smartphone`, `shirt`, `sofa`, `store` (map to lucide icons)
- `featuredProducts`: array rotated in carousel:
  - `{ id, title, priceLabel, vendorName, imageUrl }`
- `trendingTags`: `string[]` (chips under search)
- `exploreAll`: `{ title, subtitle, link }` (maps to bottom CTA card)

### Suggested CMS Payload
```json
{
  "hero": {
    "background": { "imageUrl": "https://cdn/hero.jpg" },
    "badge": { "text": "#1 Multi-Vendor Marketplace", "iconKey": "sparkles" },
    "headline": { "primaryLine": "Shop from", "highlightLine": "Verified Vendors" },
    "description": "Discover thousands of products from trusted vendors. Fast shipping, secure payments, and 24/7 customer support.",
    "search": {
      "placeholder": "Search products, brands, vendors...",
      "categories": [
        { "value": "", "label": "All Categories" },
        { "value": "electronics", "label": "Electronics" },
        { "value": "fashion", "label": "Fashion" },
        { "value": "home", "label": "Home & Living" },
        { "value": "beauty", "label": "Beauty & Health" }
      ]
    },
    "ctaSearch": { "label": "Search" },
    "categories": [
      { "name": "Electronics", "countLabel": "25K+ products", "link": "/category/Electronics", "iconKey": "smartphone" },
      { "name": "Fashion", "countLabel": "18K+ products", "link": "/category/Fashion", "iconKey": "shirt" },
      { "name": "Home & Living", "countLabel": "12K+ products", "link": "/category/Furniture", "iconKey": "sofa" },
      { "name": "Beauty & Health", "countLabel": "8K+ products", "link": "/category/Other", "iconKey": "store" }
    ],
    "featuredProducts": [
      { "id": 1, "title": "iPhone 15 Pro Max 256GB", "priceLabel": "$1,299", "vendorName": "TechStore Pro", "imageUrl": "https://cdn/iphone.jpg" },
      { "id": 2, "title": "Designer Leather Jacket", "priceLabel": "$299", "vendorName": "Fashion Hub", "imageUrl": "https://cdn/jacket.jpg" },
      { "id": 3, "title": "Modern Sofa Set 3-Piece", "priceLabel": "$1,899", "vendorName": "Home Essentials", "imageUrl": "https://cdn/sofa.jpg" }
    ],
    "trendingTags": ["Smartphones", "Laptops", "Fashion", "Home Decor", "Beauty", "Accessories"],
    "exploreAll": { "title": "Explore All Categories", "subtitle": "14 categories • 100K+ products", "link": "/all-categories" }
  }
}
```

## Category Mega Menu (`src/components/common/CategoryMegaMenu.jsx`)
- `categoriesMenu`: array of categories:
  - `name`
  - `items[]`: subcategory strings (used in both desktop and mobile)
  - `featuredProducts[]`: `{ id, title, price, image, tags[] }`
  - `iconKey` (optional; maps to lucide icon)
  - `colorKey` (optional; maps to gradient)

### Icon Keys (frontend maps to lucide icons)
- `automotive`, `property`, `electronics`, `contracting`, `services`, `camping`, `sports`, `animals`, `family`, `gifts`, `furniture`, `jobs`, `education`, `other`

### Color Keys (frontend gradient map)
- Same keys as icon; fallback to defaults if missing.

### Suggested CMS Payload
```json
{
  "categoriesMenu": [
    {
      "name": "Automotive",
      "items": ["New Cars", "Used Cars", "Classic Cars", "Junk Cars", "Wanted Cars", "Bikes"],
      "featuredProducts": [
        { "id": 11, "title": "Automotive Product 1", "price": 69.99, "image": "https://cdn/auto1.jpg", "tags": ["New", "Popular"] },
        { "id": 12, "title": "Automotive Product 2", "price": 79.99, "image": "https://cdn/auto2.jpg", "tags": ["Sale"] }
      ],
      "iconKey": "automotive",
      "colorKey": "automotive"
    },
    {
      "name": "Electronics",
      "items": ["Mobile Phones", "Tablets", "Cameras", "Home/Office Appliances", "Video Games", "Smart TVs", "Other Electronics"],
      "featuredProducts": [
        { "id": 21, "title": "Electronics Product 1", "price": 699, "image": "https://cdn/phone.jpg", "tags": ["New"] },
        { "id": 22, "title": "Electronics Product 2", "price": 499, "image": "https://cdn/tablet.jpg", "tags": ["Sale"] }
      ],
      "iconKey": "electronics",
      "colorKey": "electronics"
    }
    // ...repeat for each category as needed
  ]
}
```

## Integration Notes
- No layout/styling changes; just swap data with CMS responses.
- Frontend currently uses static icons/colors; providing `iconKey`/`colorKey` lets backend control mappings while keeping compatibility.
- If any field is missing, fallback to current hardcoded defaults to avoid blank UI.***

