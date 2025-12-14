# Web Settings (Backend-Managed Only)

Only list fields that should come from CMS/backend. Anything not listed stays hardcoded.

## Top Header (`src/components/common/TopHeader.jsx`)
- `stats`: badge labels
- `contactPhone`: phone text + tel link
- `location`: display string
- `language`: display string
- `socialLinks`: `{ facebook, twitter, instagram, music }` URLs

## Navbar (`src/components/common/Navbar.jsx`)
- `logoUrl` (optional; fallback to local asset)
- `navLinks`: `{ name, path }[]`
- `dashboardLinks`: `{ customer, vendor }`

## Category Mega Menu (`src/components/common/CategoryMegaMenu.jsx`)
- `categoriesMenu`: array:
  - `name`
  - `items[]`: subcategory strings
  - `featuredProducts[]`: `{ id, title, price, image, tags[] }`
  - `iconKey` (optional)
  - `colorKey` (optional)
- Icon keys: `automotive`, `property`, `electronics`, `contracting`, `services`, `camping`, `sports`, `animals`, `family`, `gifts`, `furniture`, `jobs`, `education`, `other`
- Color keys: same as icon keys

## Brands Slider (`src/components/home/brands/BrandsSlider.jsx`)
- `brands`: `{ name, logo }[]` (logo can be emoji or URL)

## Footer (`src/components/common/Footer.jsx`)
- `aboutBlurb`
- `contact`: `{ location, phone, email, supportHours }`
- `socialLinks`: `{ facebook, twitter, instagram, youtube }`
- `quickLinks`: `{ name, link }[]`
- `categoriesLinks`: `{ name, link }[]`
- `supportLinks`: `{ name, link }[]`
- `vendorLinks`: `{ name, link }[]`
- `appDownload`: `{ iosUrl, androidUrl }`
- `trustBadges`: labels array
- `legalLinks`: `{ name, link }[]`
- `copyrightText`

## Suggested CMS Payload Shape
- `topHeader`: `{ stats: string[], contactPhone, location, language, socialLinks: { facebook, twitter, instagram, music } }`
- `navbar`: `{ logoUrl?, navLinks: [{ name, path }], dashboardLinks: { customer, vendor } }`
- `categoriesMenu`: `[{ name, items: string[], featuredProducts: [{ id, title, price, image, tags: string[] }], iconKey?, colorKey? }]`
- `brands`: `[{ name, logo }]`
- `footer`: `{ aboutBlurb, contact: { location, phone, email, supportHours }, socialLinks: { facebook, twitter, instagram, youtube }, quickLinks: [], categoriesLinks: [], supportLinks: [], vendorLinks: [], appDownload: { iosUrl, androidUrl }, trustBadges: string[], legalLinks: [], copyrightText }`

## Integration Notes
- Do not change layout/styling; only swap values from backend.
- If a field is missing, fall back to current defaults to avoid blank UI.

