# Website Project Setup Instructions

## Prerequisites

- Node.js 18+ installed
- GitHub account
- Vercel account (free tier)
- Claude Code (with watson-brand-guidelines skill and frontend-design skill accessible)

## Step 1: Initialize the Project

```bash
npx create-next-app@latest watson-website --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd watson-website
```

## Step 2: Install Dependencies

```bash
npm install @next/mdx @mdx-js/loader @mdx-js/react
npm install gray-matter reading-time rehype-pretty-code
npm install @vercel/analytics
npm install next-sitemap
npm install sharp
```

## Step 3: Configure the Project

- Copy `design-tokens.ts` to `src/lib/tokens.ts`
- Add CSS variables from `design-tokens.ts` to `src/app/globals.css`
- Configure `tailwind.config.ts` to extend theme with brand colors and fonts
- Add Google Fonts link to `src/app/layout.tsx` (or use `next/font/google`)
- Set up MDX in `next.config.mjs`
- Create `next-sitemap.config.js`

## Step 4: Build Components First

Build ALL shared components from `component-inventory.md` BEFORE building any pages:

1. **src/components/ui/**
   - GradientBar
   - CornerAccent
   - CategoryPill
   - CTAButton
   - SectionTag
   - Monogram
   - CrosshatchBackground
   - QuoteBlock
   - StatCard
   - ComingSoonBadge

2. **src/components/layout/**
   - Nav
   - Footer
   - MobileMenu

3. **src/components/blog/**
   - BlogCard
   - BlogList
   - MDXComponents

4. **src/components/newsletter/**
   - NewsletterEmbed (full, compact, inline variants)

## Step 5: Build Pages

Follow `page-specs.md` section by section:

1. **Homepage (/)** — start here, this is the hero
2. **Links (/links)** — simplest page, good warm-up
3. **Undivided (/undivided)** — newsletter landing
4. **About (/about)** — extended story
5. **Blog (/blog)** — index + [slug] dynamic route
6. **Uses (/uses)** — tools page
7. **Speaking (/speaking)** — booking page

## Step 6: Add Integrations

- **Beehiiv:** add embed code or API call for newsletter subscribe forms
- **YouTube API:** create `src/lib/youtube.ts` to fetch latest videos (with ISR caching)
- **Cal.com:** embed widget on `/speaking` page
- **Vercel Analytics:** add `<Analytics />` to root layout

## Step 7: SEO Setup

- Install and configure `next-sitemap`
- Create metadata exports in each `page.tsx` per `seo-spec.md`
- Create default OG image at `public/og-default.jpg` (1200x630)
- Add `robots.txt` via `next-sitemap`

## Step 8: Deploy

```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit: Watson Saintsulne personal brand website"
git remote add origin [your-github-repo-url]
git push -u origin main
```

### Connect to Vercel

1. Go to vercel.com/new
2. Import the GitHub repo
3. Add environment variables (YOUTUBE_API_KEY, etc.)
4. Deploy

## Step 9: Domain Setup

- Purchase `watsonsaintsulne.com` (Namecheap recommended, ~$12/year)
- In Vercel dashboard: Settings → Domains → Add watsonsaintsulne.com
- Update DNS at registrar to point to Vercel's nameservers
- SSL is automatic via Vercel

## Step 10: Post-Launch

- Set up Vercel Analytics dashboard
- Connect Google Search Console
- Submit sitemap to Google
- Test all pages on mobile
- Run Lighthouse audit (target 90+ on all scores)

## Folder Structure (Final)

```
watson-website/
├── public/
│   ├── images/
│   │   ├── watson-headshot.jpg
│   │   ├── og-default.jpg
│   │   └── blog/
│   ├── favicon.ico
│   └── robots.txt (auto-generated)
├── content/
│   └── blog/
│       ├── 2026-04-08-fewer-decisions.mdx
│       ├── 2026-04-10-morning-standard.mdx
│       └── 2026-04-12-voice-memo-delegation.mdx
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── about/page.tsx
│   │   ├── undivided/page.tsx
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── uses/page.tsx
│   │   ├── speaking/page.tsx
│   │   └── links/page.tsx
│   ├── components/
│   │   ├── ui/
│   │   ├── sections/
│   │   ├── layout/
│   │   ├── blog/
│   │   └── newsletter/
│   └── lib/
│       ├── tokens.ts
│       ├── youtube.ts
│       ├── blog.ts (MDX utilities)
│       └── utils.ts
├── design-tokens.ts
├── CLAUDE.md
├── next.config.mjs
├── tailwind.config.ts
├── next-sitemap.config.js
├── package.json
└── tsconfig.json
```
