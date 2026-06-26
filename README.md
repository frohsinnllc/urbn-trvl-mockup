# URBN TRVL — Website Prototype

Premium, clickable redesign mockup for URBN TRVL. Static HTML/CSS/JS, no build step, no dependencies.

## Preview

```bash
# from this folder (projects/urbn-trvl/site)
python3 -m http.server 8847
# then open http://localhost:8847
```

Or just open `index.html` directly in a browser (`file://` works — the nav, footer, fonts and interactions all initialise client-side).

## Pages

| Page | File | Notes |
|---|---|---|
| Home | `index.html` | hero, trust bar, the movement, upcoming trips, experience, reviews, social, VIP |
| Destinations | `trips.html` | confirmed departures + waitlist destinations |
| Experiences | `experiences.html` | signature experience cards + host story |
| Trip detail | `trips/barbados.html`, `trips/portugal.html`, `trips/japan.html` | hero, overview, gallery, included/not, itinerary, FAQ, book/waitlist |
| About & Team | `about.html` | real founding story + team |
| Reviews | `reviews.html` | carousel + review wall |
| Journal | `blog.html` | featured + post grid (blog preview) |
| VIP Club | `vip.html` | mock signup with animated success state |
| Contact | `contact.html` | mock contact form |
| Book Now | `book.html` | mock booking request (`?trip=` preselects) |

## Architecture

- **`assets/css/styles.css`** — the entire design system in one file: tokens, typography, components, responsive rules, motion.
- **`assets/js/script.js`** — injects the shared nav + footer (so every page stays consistent), loads premium fonts, and wires sticky nav, mobile drawer, scroll-reveal, the testimonial carousel, FAQ accordion, mock forms, and a global image fallback.
- Each page sets `data-base` (`./` for root pages, `../` for `trips/`) and `data-page` (active nav highlight).

## Notes

- It is a **concept mockup** — forms don't submit, no payment is taken; success states are simulated.
- Images are Unsplash placeholders with a warm duotone; if a CDN image fails to load, a luxe gradient shows instead so the layout never breaks.
- The logo (`assets/img/urbn-trvl-logo.png`) is the original brand mark, used unmodified.
