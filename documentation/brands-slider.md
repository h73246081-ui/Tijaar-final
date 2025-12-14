# Brands Slider (CMS Fields Only)

Component: `src/components/home/brands/BrandsSlider.jsx`

Backend-managed fields:
- `brands`: array of brand entries:
  - `name` (string)
  - `logo` (string; emoji or image URL)

Usage notes:
- Keep UI/styling/classes unchanged; only supply data.
- If `logo` is a URL, ensure it points to an accessible image; emojis remain supported.
- If data is missing, fallback to current hardcoded list to avoid blank UI.

