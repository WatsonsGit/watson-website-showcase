# Watson Saintsulne — Design Assets for Claude Designs

Upload the contents of this folder alongside `CLAUDE_DESIGNS_BRIEF.md` to give Claude Designs complete context on the website.

## What's Here

### `/screenshots/desktop/` — 1280px viewport (9 images)
Full-page screenshots of every route at desktop width.

### `/screenshots/mobile/` — 375px viewport (9 images)
Same routes at iPhone-sized mobile width, showing responsive layout.

## File Index

| File | Page | What it shows |
|---|---|---|
| `01-homepage.png` | `/` | 8 alternating light/dark sections: Hero → About preview → D5 Method → Integrated Founder → Ecosystem funnel → Content/YouTube → Consulting tiers → Newsletter CTA |
| `02-about.png` | `/about` | Extended story, timeline with 6 milestones, Faith section with Psalm quote, photo gallery placeholders, press kit with 3 bio lengths, CTA section |
| `03-undivided.png` | `/undivided` | Newsletter landing. Hero with "Undivided." + ember period + corner accents + subscribe form + avatar social proof. "What You'll Get" 3-card section below |
| `04-blog.png` | `/blog` | Blog index. Category filter pills + 3-column responsive post grid |
| `05-blog-post.png` | `/blog/fewer-decisions` | Individual post template. Shows category pill, Playfair title, Crimson Pro body at 17px, takeaway box, related posts |
| `06-uses.png` | `/uses` | Tools & stack page. 7 categories with vertical list items |
| `07-speaking.png` | `/speaking` | Topics grid (4 cards), past events timeline, booking placeholder, testimonials |
| `08-links.png` | `/links` | Dark-mode link-in-bio. 3 tiers: gradient CTAs (disabled = coming soon), outline CTAs, outlineLight CTAs for social |
| `09-404.png` | 404 | Custom not-found page. Monogram + gradient "404" + Playfair heading + back button + tagline |

## Upload Instructions for Claude Designs

1. Upload `CLAUDE_DESIGNS_BRIEF.md` (the design system rules document)
2. Upload all 18 PNGs from `screenshots/desktop/` and `screenshots/mobile/`
3. (Optional) Upload `reference/reference-watson-website.jsx` and `reference/reference-undivided-mockups.jsx` — the approved JSX mockups the site was built from. These are interactive React components showing the exact design Watson approved.

With all three layers, Claude Designs has:
- **Rules** (brief) — what colors, fonts, spacing, components to use
- **Visual output** (screenshots) — what the site actually looks like now
- **Source mockups** (JSX) — the design intent Watson approved

## Brand Quick Reference

- **Primary color:** Ember `#AD5038`
- **Secondary color:** Gold `#C4A574`
- **Signature gradient:** `linear-gradient(135deg, #AD5038, #C4A574)`
- **Brand statement:** "Division Dilutes. Clarity Compounds."
- **5 fonts:** Playfair Display, Cormorant Garamond (always italic), Source Sans 3, Crimson Pro, JetBrains Mono

See `CLAUDE_DESIGNS_BRIEF.md` for the complete system.
