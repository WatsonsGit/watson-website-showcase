/**
 * Custom Skills — the Claude skills Watson built personally, sold from the
 * Garden of Edenville Labs (under the apps).
 *
 * These are NOT apps: no logo, no orbit. Each is a productized skill a buyer
 * can read about and check out. Stripe is not wired yet, so each `commerce`
 * is a `stripe` entry with the Payment Link/price left blank. The moment
 * Watson creates a Stripe Payment Link, paste it into `commerce.paymentLink`
 * (and set `price`) and that skill goes live for purchase. No code change.
 *
 * Only Watson's own custom-built, sellable skills belong here. Keep his private
 * business automation (dance, real estate, email) and framework/marketplace
 * skills out of this list.
 */

import type { AppCommerce } from "./garden-apps";

export type GardenSkill = {
  slug: string;
  name: string;
  pitch: string; // one-line promise (card)
  blurb: string; // full description (detail)
  /** Display price once set, e.g. "$29". Left blank until Watson prices it. */
  price?: string;
  commerce: AppCommerce;
};

export const gardenSkills: GardenSkill[] = [
  {
    slug: "youtube-university",
    name: "YouTube University",
    pitch: "Turn any YouTube video into a personalized, executable gameplan.",
    blurb:
      "Drop in any YouTube link and get back a plan, not just notes. It pulls the transcript, extracts every tool, community, resource, and step the creator recommends, finds free alternatives to the paid picks, runs a short interview to fit the plan to your situation, then hands you a ready-to-run gameplan. Stop watching and start shipping.",
    commerce: { kind: "stripe", label: "Get this skill" },
  },
  {
    slug: "simplicity-deep-research",
    name: "Simplicity Deep Research",
    pitch: "A multi-source deep research engine that outworks Perplexity.",
    blurb:
      "Ask one hard question and get a cited, decision-grade answer. It decomposes the query, runs iterative searches across multiple engines, reads full pages instead of snippets, cross-references the sources, and synthesizes a referenced report. Built to exceed Perplexity Deep Research on depth and honesty.",
    commerce: { kind: "stripe", label: "Get this skill" },
  },
  {
    slug: "chat-recall",
    name: "Chat Recall",
    pitch: "Search and synthesize across your entire Claude history.",
    blurb:
      "Your past decisions, frameworks, and half-finished drafts are buried across hundreds of chats. Chat Recall searches your whole Claude history, workspace files, version history, and project transcripts, then returns a cited, decision-grade synthesis of what you already figured out. Native search gives snippets; this gives answers.",
    commerce: { kind: "stripe", label: "Get this skill" },
  },
  {
    slug: "content-breadcrumb",
    name: "Content Breadcrumb",
    pitch: "Capture one idea, get drafts for every platform.",
    blurb:
      "The best content dies as a passing thought. Breadcrumb catches any idea, lesson, or win the moment it lands, then expands it on demand into platform-ready drafts for X, LinkedIn, Instagram, YouTube, and your newsletter, all in your voice. Never stare at a blank page again.",
    commerce: { kind: "stripe", label: "Get this skill" },
  },
  {
    slug: "simplify",
    name: "Simplify",
    pitch: "Re-render any dense answer as a plain-English breakdown.",
    blurb:
      "When a response goes over your head, Simplify rewrites it as a warm, conversational explanation built around a real-world analogy, no jargon, no condescension. Turn any technical wall of text into something you actually understand and can act on.",
    commerce: { kind: "stripe", label: "Get this skill" },
  },
  {
    slug: "visual-mockup",
    name: "Visual Mockup",
    pitch: "See a clickable mockup before a line of code is written.",
    blurb:
      "Approve the look before you build it. Visual Mockup generates real, clickable HTML mockups of any dashboard, page, or component, screenshots them, and opens a viewer so you can react to a picture instead of a prompt. Catch the wrong direction in minutes, not after a day of building.",
    commerce: { kind: "stripe", label: "Get this skill" },
  },
  {
    slug: "animated-website",
    name: "Animated Website",
    pitch: "Turn any video into a luxury scroll-animated website.",
    blurb:
      "Feed it a video and get back a polished, scroll-animated landing page with parallax and motion, on-brand and ready to ship. The cinematic site treatment that usually costs a studio, generated from footage you already have.",
    commerce: { kind: "stripe", label: "Get this skill" },
  },
  {
    slug: "skool-transcript-extractor",
    name: "Skool Transcript Extractor",
    pitch: "Pull every lesson transcript from a Skool course into one file.",
    blurb:
      "Course content is locked in video. This pulls the full transcript from every lesson in a Skool community course and compiles them into one clean, labeled markdown file you can search, study, or feed to an AI. Turn hours of watching into a document in minutes.",
    commerce: { kind: "stripe", label: "Get this skill" },
  },
];
