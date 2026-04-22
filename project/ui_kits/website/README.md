# Website UI Kit — Harborne Dental Collaborative

## Overview
A high-fidelity click-through prototype of the Harborne Dental Collaborative marketing website. Built from the written brand guidelines (no codebase or Figma source was available).

## Pages
| Page | Description |
|------|-------------|
| **Home** | Hero, treatments grid, quote band, patient journey, team, footer |
| **Treatments** | Full treatments listing |
| **Team** | Dark hero + team grid |
| **Journey** | Patient journey steps |
| **Contact** | Contact form + address |

Navigation between pages is handled by the floating bottom bar in the prototype.

## Booking Modal
Triggered by "Book a Consultation" CTAs. Three-step flow: personal details → appointment preference → confirmation.

## Components
| File | Exports |
|------|---------|
| `Header.jsx` | `Header` — light/dark variants, active page highlight |
| `Hero.jsx` | `Hero` — dark hero with stat overlay |
| `TreatmentCard.jsx` | `TreatmentCard`, `TreatmentsSection` |
| `TeamSection.jsx` | `TeamMember`, `TeamSection` |
| `Footer.jsx` | `Footer` |

## Notes
- All clinical photography uses styled placeholders — replace with real images.
- Logo uses a placeholder tooth-mark motif — replace with official SVG.
- Placeholder contact details used throughout — update before production use.
- No real form submission logic; forms are cosmetic only.
