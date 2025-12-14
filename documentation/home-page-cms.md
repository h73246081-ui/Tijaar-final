# Home Page – Backend-Managed Data Map

The Home page (`src/pages/Home.jsx`) composes existing components. Only the fields below should come from CMS/backend; UI/styling/layout stay unchanged.

## Top Header (`src/components/common/TopHeader.jsx`)
- `stats`: badge labels
- `contactPhone`: phone text + tel link
- `location`: display string
- `language`: display string
- `socialLinks`: `{ facebook, twitter, instagram, music }`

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

## Notes
- Other Home subcomponents (Hero, DealsSlider, FeaturedListings, RecentlyAdded, StatsCounter, Testimonials, AppDownload, Newsletter, TopCategoryProducts) are currently wired to local/static data; if made dynamic later, add their fields similarly. Keep layout/styles unchanged.

