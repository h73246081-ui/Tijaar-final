# Contact Page – Backend-Managed Data Map

Component: `src/components/contact/ContactUs.jsx`

Only backend/CMS fields are listed. Keep UI/styling/layout unchanged; replace hardcoded data with API/CMS values.

## Contact Methods
- `contactMethods`: array of
  - `iconKey` (e.g., phone, mail, mapPin)
  - `title`
  - `value`
  - `description`
  - `color` (gradient class, e.g., "from-green-500 to-emerald-600")

## Social Links
- `socialLinks`: array of
  - `iconKey` (e.g., facebook, twitter, instagram, youtube, linkedin)
  - `name`
  - `link`
  - `color` (hover/bg class)

## Location / Map
- `location`: display string
- `mapEmbedUrl`: URL for map iframe (current Google Maps embed)

## FAQs
- `faqs`: array of `{ question, answer }`

## Support Contact
- `supportPhone`
- `supportEmail`

## Form Behavior
- Form fields (name, email, subject, message) are UI-only; submission handler is local. If backed by API, send payload `{ name, email, subject, message }` to your endpoint; keep UI intact.

## Suggested Payload Example
```json
{
  "contactMethods": [
    { "iconKey": "phone", "title": "Phone", "value": "+971 50 123 4567", "description": "Call us anytime", "color": "from-green-500 to-emerald-600" },
    { "iconKey": "mail", "title": "Email", "value": "support@demarket.com", "description": "Send us an email", "color": "from-blue-500 to-indigo-600" },
    { "iconKey": "mapPin", "title": "Address", "value": "Dubai, UAE", "description": "Visit our office", "color": "from-purple-500 to-pink-600" }
  ],
  "socialLinks": [
    { "iconKey": "facebook", "name": "Facebook", "link": "#", "color": "hover:bg-blue-600" },
    { "iconKey": "twitter", "name": "Twitter", "link": "#", "color": "hover:bg-sky-500" }
  ],
  "location": "Dubai, United Arab Emirates",
  "mapEmbedUrl": "https://www.google.com/maps/embed?...",
  "faqs": [
    { "question": "How do I track my order?", "answer": "..." }
  ],
  "supportPhone": "+971 50 123 4567",
  "supportEmail": "support@demarket.com"
}
```

## Integration Notes
- Swap the hardcoded `contactMethods`, `socialLinks`, `faqs`, `location`, `mapEmbedUrl`, `supportPhone`, `supportEmail` with backend/CMS data.
- Keep all Tailwind classes and layout; do not alter design.***

