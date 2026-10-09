# Blog System Schema

## MDX Frontmatter Schema

Every blog post is an MDX file named `YYYY-MM-DD-slug.mdx` stored in `/content/blog/`

```yaml
---
title: "Post Title Here"
description: "One-sentence summary for meta description and excerpts (max 160 chars)"
date: "2026-04-08"
category: "ai-systems" # Options: faith-growth, ai-systems, take-action, philosophy, build-in-public
tags: ["ai", "productivity", "d5-method"] # Freeform tags for filtering
readTime: "4 min" # Estimated read time
featured: false # If true, shows in featured position on blog index
draft: false # If true, hidden from production
image: "/images/blog/slug-hero.jpg" # Optional hero image
---
```

## Blog Post Structure

- **Hero section:** title, date, category pill, read time, optional hero image
- **Author byline:** WS monogram + "Watson Saintsulne" + date
- **Body:** MDX rendered with custom components (uses Crimson Pro for body, Playfair for headings)
- **Bottom:** newsletter CTA ("Enjoyed this? Subscribe to Undivided."), share buttons, related posts

## Content Pipeline

Morning brief → Blog draft → Newsletter excerpt

1. Watson's morning brief (assembled by his agent team) contains activity summaries, insights, lessons from the day
2. The newsletter agent (Newton) drafts a blog post from the morning brief material
3. Watson reviews and approves the draft
4. The `.mdx` file gets committed to the repo in `/content/blog/`
5. Vercel auto-deploys on push to main
6. For the newsletter: Newton pulls the core insight from the blog post and reformats it as The Thought / The Testimony / The Takeaway (under 500 words)

## MDX Custom Components Available in Posts

- `<Callout type="thought|testimony|takeaway">` — styled section boxes
- `<QuoteBlock>` — branded quote with ember-gold left border
- `<GradientBar />` — visual divider
- `<CTAButton>` — inline CTA
- `<CategoryPill>` — inline category reference

## Sample Posts (Placeholders)

### Sample Post 1
**Title:** "You Don't Need More Tools. You Need Fewer Decisions."

**Category:** ai-systems

**Description:** "The real cost of division isn't bad decisions. It's the energy tax of making decisions that should already be made."

**Tags:** ["ai", "productivity", "decision-fatigue"]

### Sample Post 2
**Title:** "The Morning That Changed My Standard Forever"

**Category:** faith-growth

**Description:** "How a single commitment to discipline before sunrise rebuilt everything I thought I'd lost."

**Tags:** ["faith", "discipline", "morning-routine"]

### Sample Post 3
**Title:** "I Replaced Three Project Management Tools With One Voice Memo"

**Category:** build-in-public

**Description:** "How delegating to an AI Chief of Staff gave me back four hours a week."

**Tags:** ["ai", "delegation", "build-in-public", "d5-method"]
