# Harborne Dental Collaborative — Design System

## Overview

**Harborne Dental Collaborative** is a premium, specialist orthodontic and aesthetic dental clinic based in Birmingham, UK (Harborne area). The practice positions itself as a high-end private medical facility — not a high-street dentist — with an emphasis on specialist care, aesthetic outcomes, and a reassuring, authoritative patient experience.

**Products / Surfaces:**
- **Marketing Website** — The primary patient-facing surface. Communicates trust, expertise, and aesthetics. Key sections include treatments, team, patient journeys, and booking.

> _No codebase or Figma link was provided. This design system is built entirely from the written brand guidelines supplied. If a codebase or Figma file becomes available, re-attach it via the Import menu so the UI kit can be updated with pixel-accurate component data._

---

## CONTENT FUNDAMENTALS

### Language & Localisation
- **British English strictly.** Centre, Specialise, Aesthetic, Colour, Recognise, Behaviour, Practise (verb) / Practice (noun).
- No Americanisms. Never "Orthodontist Center", always "Orthodontic Centre".

### Voice & Tone
- **Professional, empathetic, authoritative, reassuring.**
- We are medical specialists, not salespeople. Avoid pushy or promotional language.
- Speak to patients as intelligent adults. Trust is earned through clarity and expertise, not hype.
- Warm but not casual. Never flippant, never over-familiar.
- Use "you" to address the patient directly. Use "we" to refer to the practice.
- Never use "amazing", "incredible", "life-changing" without clinical context.

### Casing
- **Sentence case** for body copy and UI labels (not Title Case for every word).
- **All-caps with tracked letter-spacing** for small UI labels, nav items, and button text — communicates premium restraint.
- Headings: sentence case or full lowercase for editorial flair; never ALL CAPS for display headings.

### Emoji & Special Characters
- **No emoji.** This is a medical practice — emoji undermine clinical authority.
- Typographic details: use proper en-dashes (–) not hyphens in ranges; curly quotes; `·` or `—` as decorative dividers.

### Example Copy Patterns
- ✅ "Specialist orthodontic care, tailored to you."
- ✅ "We work with you to achieve results that last."
- ✅ "Our team of specialists combines clinical precision with an aesthetic eye."
- ❌ "Amazing smile transformations you'll love!"
- ❌ "Get your dream smile today 😊"

---

## VISUAL FOUNDATIONS

### Color System
| Role | Hex | Usage |
|------|-----|-------|
| Primary Light Background | `#f8f8f8` | Page backgrounds, section fills — warm off-white, not clinical pure white |
| Primary Dark | `#211f25` | Text, dark section backgrounds, dramatic hero areas |
| Brand Accent | `#ac8d5a` | CTAs, borders, gold UI accents — muted brass, never garish |
| Light Text | `#ffffff` | Text on dark/accent backgrounds only |

### Typography
| Role | Family | Weights | Notes |
|------|--------|---------|-------|
| Display / Headings | Cormorant Garamond, serif | 300, 400 | Delicate, luxurious. Never bold. Italic variant for pull quotes. |
| Body / UI / Nav | Montserrat, sans-serif | 400, 500, 600 | Clean, legible. Track uppercase UI elements widely. |

### Backgrounds & Atmosphere
- Primary sections: `#f8f8f8` off-white — warm, not clinical.
- Dramatic sections (hero, CTA panels): `#211f25` deep charcoal — creates gravitas.
- Pure white `#ffffff` cards on `#f8f8f8` backgrounds for subtle depth.
- No gradients. No texture patterns. No background images as decorative filler.
- Photography (clinical/team) sits in contained image blocks with `border-radius: 8px`.

### Spacing & Layout
- Generous negative space is a design element — never fill every gap.
- Section padding: `py-24` to `py-32` equivalent (96–128px vertical).
- Content max-width: ~1280px (`max-w-7xl`).
- Asymmetric editorial layouts preferred over symmetric 3-column grids.
- Grid: typically 12-column with wide gutters; break into 7/5 or 8/4 splits for editorial feel.

### Borders & Geometry
- Primary button: `border-radius: 8px` — not pill, not square.
- Images: `border-radius: 4px` or `8px`.
- Cards: `border-radius: 8px`. Very soft shadow: `0 4px 24px rgba(33,31,37,0.05)`.
- Borders as accents: `1px solid #ac8d5a` — gold hairlines, used sparingly.
- Never heavy drop-shadows. Depth via background color contrast, not shadows.

### Animation & Interaction
- Transitions: slow, elegant fades. `transition: 0.3s ease`.
- Hover states: subtle opacity reduction (`opacity: 0.8`) or gentle color lightening. No aggressive scale effects.
- Press/active states: slight darkening of accent color.
- No bounces, springs, or playful motion — this is a medical environment.

### Iconography
- Minimal use of icons. When used, thin-stroke line icons only (e.g. Lucide icons at 1.5px stroke).
- No filled/solid icons. No emoji. No Unicode glyphs as icons.
- See ICONOGRAPHY section below.

### Imagery
- Clinical photography: clean, well-lit, natural colour tones. Not over-saturated.
- Team photography: warm, professional, approachable.
- `border-radius: 8px` on all images.
- Never full-bleed background images (too distracting for medical context).
- Contained image blocks with generous white space around them.

### Cards
- Background: `#ffffff` on `#f8f8f8` backgrounds.
- Border: none, or `1px solid rgba(33,31,37,0.08)`.
- Shadow: `0 4px 24px rgba(33,31,37,0.05)` — barely-there.
- Border-radius: `8px`.

---

## ICONOGRAPHY

**Approach:** Minimal. Icons are not decorative; they clarify or navigate.
- **Icon library:** Lucide Icons (CDN: `https://unpkg.com/lucide@latest`) — thin stroke, 1.5px weight, geometric, consistent.
- **Usage:** Small navigational cues (chevrons, close, menu) and treatment category markers only.
- **Size:** 16px–20px for inline UI; 24px max for standalone.
- **Colour:** Inherit from text colour (`#211f25`) or accent (`#ac8d5a`).
- **No logos used as icons.** No emoji. No filled icons.
- **Substitution note:** No custom icon font was provided. Lucide is used as the closest match (thin geometric stroke style). Replace with a bespoke icon set if one is created.

_No logo files were provided with this brief. Placeholder logo treatment used in UI kit. Please supply SVG logo files to place in `assets/`._

---

## File Index

```
README.md                          ← You are here
SKILL.md                           ← Agent skill definition
colors_and_type.css                ← CSS custom properties (tokens)
assets/                            ← Logos, images, brand assets
  placeholder-logo.svg             ← Placeholder — replace with real SVG
preview/                           ← Design System tab cards
  colors-primary.html
  colors-semantic.html
  type-display.html
  type-body.html
  type-scale.html
  spacing-tokens.html
  spacing-in-use.html
  radii-shadows.html
  btn-primary.html
  btn-secondary.html
  cards.html
  form-inputs.html
  nav-header.html
  badge-tag.html
ui_kits/
  website/
    README.md
    index.html                     ← Interactive website prototype
    Header.jsx
    Hero.jsx
    TreatmentCard.jsx
    TeamSection.jsx
    Footer.jsx
```
