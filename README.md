# watsonsaintsulne.com

The personal brand site of Watson Saintsulne: essays, a blog, speaking, a dance page with live event listings, and the "Undivided" framework. Live at **[watsonsaintsulne.com](https://watsonsaintsulne.com)**.

Built and maintained by Watson with Claude Code as the engineering partner. This repository is a clean public copy of the production code, published as a portfolio piece.

![Homepage, desktop](design-assets/screenshots/desktop/01-homepage.png)

## What it shows

- **Editorial design system.** Custom typography and color tokens (`specs/design-tokens.ts`), with a component inventory and page specs written before the build (`specs/`).
- **MDX blog.** Posts live as files in `content/blog/` and render through `next-mdx-remote`, so writing a post never touches code.
- **Event pages that update from data.** The dance page lists upcoming events, venues and booking details from typed data, so adding an event is a one-entry change.
- **Mobile first.** Every page was checked at phone and desktop sizes (`design-assets/screenshots/`).
- **SEO built in.** Page metadata and structured data follow `specs/seo-spec.md`.

## Stack

Next.js 16 (App Router, TypeScript), React 19, Tailwind CSS, MDX, deployed on Vercel.

## Run it locally

```bash
npm install
cp .env.example .env.local   # fill in only what you need; every value is optional for a local preview
npm run dev
```

Then open http://localhost:3000.

## Screens

| Desktop | Mobile |
|---|---|
| ![About](design-assets/screenshots/desktop/02-about.png) | ![About, mobile](design-assets/screenshots/mobile/02-about.png) |
| ![Blog post](design-assets/screenshots/desktop/05-blog-post.png) | ![Blog post, mobile](design-assets/screenshots/mobile/05-blog-post.png) |

---

Questions about how it was built: [support@edenvillelabs.com](mailto:support@edenvillelabs.com).
