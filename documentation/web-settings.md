# Web Settings (Backend-Managed Only)

Only list fields that should come from CMS/backend. Anything not listed stays hardcoded in the frontend.

## Top Header (`src/components/common/TopHeader.jsx`)
- `stats`: badge labels (e.g., "50K+ Verified Sellers", "Safe Transactions", "Direct Chat with Sellers")
- `contactPhone`: phone text + tel link
- `location`: display string (e.g., "Dubai, UAE")
- `language`: display string (e.g., "EN")
- `socialLinks`: `{ facebook, twitter, instagram, music }` URLs

## Category Mega Menu (`src/components/common/CategoryMegaMenu.jsx`)
- `categoriesMenu`: array of categories with:
  - `name`
  - `items[]`: subcategory strings
  - `featuredProducts[]`: `{ id, title, price, image, tags[] }`
  - `iconKey` (optional mapping to icon)
  - `colorKey` (optional mapping to gradient)

## Footer (`src/components/common/Footer.jsx`)
- `aboutBlurb`: marketplace description paragraph
- `contact`:
  - `location`
  - `phone`
  - `email`
  - `supportHours`
- `socialLinks`: `{ facebook, twitter, instagram, youtube }` URLs
- `quickLinks`: `{ name, link }[]`
- `categoriesLinks`: `{ name, link }[]`
- `supportLinks`: `{ name, link }[]`
- `vendorLinks`: `{ name, link }[]`
- `appDownload`: `{ iosUrl, androidUrl }`
- `trustBadges`: labels array (e.g., "Verified Vendors", "Secure Payments", "24/7 Support")
- `legalLinks`: `{ name, link }[]` (Terms, Privacy, Cookie, Sitemap)
- `copyrightText`

## Suggested CMS Payload Shape
- `topHeader`: `{ stats: string[], contactPhone, location, language, socialLinks: { facebook, twitter, instagram, music } }`
- `categoriesMenu`: `[{ name, items: string[], featuredProducts: [{ id, title, price, image, tags: string[] }], iconKey?, colorKey? }]`
- `footer`: `{ aboutBlurb, contact: { location, phone, email, supportHours }, socialLinks: { facebook, twitter, instagram, youtube }, quickLinks: [], categoriesLinks: [], supportLinks: [], vendorLinks: [], appDownload: { iosUrl, androidUrl }, trustBadges: string[], legalLinks: [], copyrightText }`

## Integration Notes
- Keep existing layout/styling; only swap values with backend data.
- If a field is missing, fall back to current defaults to avoid blank UI.

