# Auriga Resorts

A luxury resort &amp; spa website for **Auriga Resorts**, built as a fast, dependency-free static
site (no build step required).

Design language — a deep emerald &amp; gold palette on a warm cream background, paired with
Cormorant Garamond (display) and Jost (body) — inspired by upscale Indian resort hospitality
sites, then extended with original copy, an expanded room lineup, and a few functional
enhancements not present in the reference:

- **Booking enquiry form** that hands off directly to WhatsApp with a pre-filled message
  (dates, guests, room type) instead of just a static "chat" button.
- **Scroll-reveal animations**, a sticky header that activates on scroll, and an animated
  mobile navigation drawer.
- **Gallery lightbox** with keyboard (Esc / ← / →) and click navigation.
- **Auto-advancing testimonial carousel** with dot navigation.
- Semantic HTML, `aria-*` labelling, a skip-to-content link, and responsive layouts down to
  360px-wide phones.

## Structure

```
index.html        Markup for every section (nav, hero, about, rooms, amenities,
                   dining, events/banquets, gallery, testimonials, location, booking, footer)
css/style.css      Design tokens (CSS custom properties) + all component/section styles
js/main.js         Nav, scroll reveal, carousel, lightbox, booking-form → WhatsApp handoff
images/            Section photography (free-to-use stock photos, downloaded locally so the
                   site has no runtime dependency on an external image host)
```

## Running locally

No build tooling needed — just serve the folder statically:

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

Or open `index.html` directly in a browser.

## Before going live — replace placeholder details

The following are placeholders and should be swapped for the real property's information in
`index.html`:

- Phone / WhatsApp number (`+91 98765 43210`, appears in the header CTA, footer and the two
  `wa.me` links) — also update `WHATSAPP_NUMBER` at the top of `js/main.js`.
- Email address (`reservations@aurigaresorts.com`).
- Street address in the footer and the Google Maps embed under **Location & Directions**.
- Room pricing and guest review quotes.
- Section photography in `images/` — these are free-to-use stock photos (sourced from Unsplash,
  hand-picked and verified per section: pool/hero, each room type, each dining venue, both
  banquet halls, and the gallery) standing in for real property photography. Swap in actual
  photos of the property for production; keep the same filenames or update the `src`/`href`
  attributes in `index.html` to match.
- Social links (Instagram/Facebook currently point to `#`).
