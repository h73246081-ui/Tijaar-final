# Theme & Component Style Guide (Tailwind, Admin Panel)

Use these tokens and patterns to build a Laravel admin panel that matches the existing frontend. Keep classes Tailwind-first; avoid inline styles. All colors/radii/shadows mirror current UI.

## Core Tokens
- Colors:
  - Primary: `#1790d7` → `bg-[#1790d7]`, `text-[#1790d7]`, gradients with `#4db3e8`
  - Primary gradient: `from-[#1790d7] to-[#4db3e8]`
  - Accent hover: `hover:bg-[#1790d7]/10`, `hover:text-[#1790d7]`
  - Text: `text-gray-900`, secondary `text-gray-600`, muted `text-gray-500/400`
  - Borders: `border-gray-100/200`
  - Surfaces: `bg-white`, subtle surface `bg-gray-50`
- Radii: `rounded-lg`, `rounded-xl`, `rounded-2xl` for hero/cards; pills `rounded-full`
- Shadows:
  - Soft: `shadow-sm`, `shadow`
  - Elevated: `shadow-lg shadow-gray-100/50`
  - Hover pop: `hover:shadow-xl hover:shadow-indigo-500/25`
- Transitions: `transition-all duration-200/300`, `hover:scale-105`, `hover:translate-y-[-2px]`
- Spacing: use `px-4/6/8`, `py-2/3/4`, `gap-2/3/4`
- Typography: headings `font-bold`, body `text-sm`–`text-base`, labels `text-xs uppercase tracking-wide`

## Layout Containers
- Page wrap: `max-w-7xl mx-auto px-4 lg:px-8`
- Sections: `py-6`–`py-12`; use `grid` with `gap-4/6/8` and responsive cols (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3/4`)

## Cards
- Base card: `bg-white border border-gray-100 rounded-xl shadow-sm`
- Hover: add `hover:border-[#1790d7]/20 hover:shadow-lg hover:shadow-gray-200/60`
- Padded card: `p-4 md:p-5`
- Featured badge: gradient pill `bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white text-xs font-semibold rounded-full px-3 py-1`

## Buttons
- Primary (solid): `bg-gradient-to-r from-[#1790d7] to-[#4db3e8] text-white font-semibold rounded-xl px-4 py-2 hover:shadow-lg hover:shadow-indigo-500/25 transition-all`
- Primary (outline): `border border-[#1790d7] text-[#1790d7] rounded-xl px-4 py-2 hover:bg-[#1790d7]/10`
- Ghost: `text-gray-700 hover:bg-gray-100 rounded-lg px-3 py-2`
- Icon buttons: `p-2 rounded-lg hover:bg-gray-100 text-gray-600` (active: `text-[#1790d7]`)
- Destructive: `bg-red-500 text-white hover:bg-red-600 rounded-lg px-4 py-2`

## Inputs & Selects
- Base: `w-full rounded-xl bg-gray-50 border border-transparent focus:border-[#1790d7]/30 focus:ring-2 focus:ring-[#1790d7]/20 text-gray-700 placeholder-gray-400 px-4 py-3 transition-all`
- Select icon affordance: `relative` with left icon and `ChevronDown` on right; padding to match.

## Badges & Chips
- Neutral chip: `bg-gray-100 text-gray-700 rounded-full px-3 py-1 text-sm`
- Accent chip: `bg-[#1790d7]/10 text-[#1790d7] rounded-full px-3 py-1 text-sm`
- Status badges: success `bg-green-500/10 text-green-600`, warning `bg-amber-500/10 text-amber-600`, danger `bg-red-500/10 text-red-600`

## Tables (Admin)
- Wrapper: `bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden`
- Header cells: `bg-gray-50 text-gray-700 uppercase text-xs font-semibold tracking-wide`
- Body cells: `text-gray-700 text-sm border-b border-gray-100`
- Row hover: `hover:bg-gray-50`
- Pagination buttons: use Primary/Outline styles with `rounded-lg px-3 py-2`

## Modals
- Backdrop: `bg-black/40 backdrop-blur-sm`
- Container: `bg-white rounded-2xl shadow-2xl p-6 max-w-lg w-full`
- Close icon: `p-2 rounded-full hover:bg-gray-100`

## Alerts / Snackbar (admin)
- Success: `bg-green-50 text-green-700 border border-green-100 rounded-lg px-4 py-3`
- Error: `bg-red-50 text-red-700 border border-red-100 rounded-lg px-4 py-3`
- Info: `bg-blue-50 text-blue-700 border border-blue-100 rounded-lg px-4 py-3`
- Include subtle icon + close button with ghost style.

## Tabs
- Container: `flex gap-2 border-b border-gray-100`
- Tab: `px-4 py-2 rounded-t-lg text-sm font-medium text-gray-600 hover:bg-gray-50`
- Active: `text-[#1790d7] border-b-2 border-[#1790d7] bg-[#1790d7]/5`

## Lists / Sidebar Items
- Item: `flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50`
- Active: `bg-[#1790d7]/10 text-[#1790d7]`

## Hover/Focus Patterns
- Cards: lift with `hover:shadow-lg hover:-translate-y-0.5`
- Buttons: `whileHover` scale (if using framer) or `hover:scale-[1.02]`
- Inputs: focus ring `focus:ring-[#1790d7]/20` and border tint

## Skeletons
- Base: `animate-pulse bg-gray-100 rounded`
- Lines: `h-3 bg-gray-100 rounded`
- Avatar: `h-10 w-10 rounded-full bg-gray-100`

## Gradients & Accents
- Primary gradient: `from-[#1790d7] to-[#4db3e8]`
- Accent surfaces: `bg-[#1790d7]/5` for highlighted blocks
- Divider: `border-gray-100` or `bg-gray-100 h-px`

## Iconography
- Use lucide icons; sizes: 16–24 for actions, 32–48 for hero/feature
- Color: default `text-gray-500`, active `text-[#1790d7]`

## Forms (Admin CRUD)
- Form card: `bg-white border border-gray-100 rounded-xl shadow-sm p-5`
- Field spacing: `space-y-4`
- Labels: `text-sm font-medium text-gray-700`
- Help text: `text-xs text-gray-500`
- Error text: `text-xs text-red-600 mt-1`

## Panels & Stats
- Stat card: `bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex items-center gap-3`
- Icon pill: `p-3 rounded-xl bg-gradient-to-br from-[#1790d7] to-[#4db3e8] text-white`
- Value: `text-2xl font-bold text-gray-900`; label: `text-sm text-gray-500`

## Buttons Group / Filters
- Group container: `flex flex-wrap gap-2`
- Filter pill: `px-3 py-1.5 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50`
- Active filter: `bg-[#1790d7]/10 text-[#1790d7] border-[#1790d7]/30`

## Toast Placement (admin)
- Top-right, stacked with gap: `fixed top-4 right-4 space-y-3 z-50`
- Toast card: `rounded-lg shadow-lg px-4 py-3 border`

## Data Empty States
- Container: `bg-white border border-gray-100 rounded-xl p-8 text-center`
- Icon: `text-gray-300 w-12 h-12 mx-auto mb-3`
- Title: `text-gray-900 font-semibold`
- Subtitle: `text-gray-500 text-sm`
- CTA: primary/outline buttons

## Responsive Notes
- Use `md:` to add spacing/columns, `lg:` for desktop grids; keep padding consistent (`px-4 lg:px-8`)
- Sticky headers: `sticky top-0 bg-white/95 backdrop-blur border-b`

## Gradients for Category/Feature Blocks (optional map)
- Automotive: `from-blue-500 to-cyan-500`
- Property: `from-amber-500 to-orange-500`
- Electronics: `from-purple-500 to-pink-500`
- Contracting: `from-slate-500 to-gray-600`
- Services: `from-teal-500 to-green-500`
- Camping: `from-emerald-500 to-lime-500`
- Sports: `from-red-500 to-rose-500`
- Animals: `from-yellow-500 to-amber-500`
- Family: `from-pink-500 to-rose-400`
- Gifts: `from-violet-500 to-purple-500`
- Furniture: `from-orange-500 to-red-500`
- Jobs: `from-indigo-500 to-blue-500`
- Education: `from-cyan-500 to-blue-500`
- Other: `from-gray-500 to-slate-500`

