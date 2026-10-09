# Watson Saintsulne Personal Website — Page Specifications

**Brand:** Life Performance Mastery (LPM)
**Domain:** watsonsaintsulne.com
**Thesis:** "Division Dilutes. Clarity Compounds."
**Updated:** 2026-04-05

---

## Global Brand Standards

### Color Palette
- **Primary:** Ember #AD5038
- **Secondary:** Gold #C4A574
- **Backgrounds:** Cream #FAF9F6, Warm White #F5F2ED, Parchment #EEE9E0
- **Dark Mode:** #181818 (hero/dark sections), #0D1117 (ecosystem card backgrounds)
- **Accents:** Sage (D3 Delegate), Slate (D4 Do), Ember-light (D5 Demonstrate)

### Typography
- **Headers (H1, H2):** Playfair Display (400, 500, 600, 700 weights)
- **Taglines/Quotes:** Cormorant Garamond italic (300, 400)
- **Body Copy:** Source Sans 3 (300, 400, 500, 600)
- **Timeline/Meta:** JetBrains Mono (300, 400, 500)
- **Long-form:** Crimson Pro (300, 400, 500, 600)
- **Code/Stats:** JetBrains Mono

### Visual Elements
- **Corner Accent Brackets:** Used on cards, containers, and design elements
- **Diamond Crosshatch:** 2-4% opacity overlay on cream/light backgrounds
- **Gradient Bars:** Ember-to-Gold linear-gradient(135deg, #AD5038, #C4A574)
- **Glows:** Subtle ember glow (top-right of hero), gold glow (bottom-left)
- **Watermarks:** WS monogram at 8% opacity on backgrounds

### Aesthetic Principles
- Refined minimalism with warmth
- Editorial, intentional, never generic or "AI-generated"
- Real photography over AI-generated visuals
- High whitespace, breathing room
- Subtle motion (no jarring transitions)

---

## Page 1: Homepage (/)

### Section 1.1: Navigation (Fixed)
**Position:** Fixed top, z-index priority
**Background:** Transparent on page load → solid dark (#181818) on scroll (50px+)
**Padding:** 20px horizontal, 16px vertical
**Layout:** 3-column grid

**Left Column (Logo)**
- WS Monogram (40x40px)
- Linked to homepage
- No text label

**Center Column (Links)**
- Horizontal nav: About | Method | Ecosystem | Content | Consulting | Newsletter
- Font: Source Sans 3, 600, 14px
- Color: Parchment (#FAF9F6) on dark background
- Spacing: 40px between links
- Active state: Ember underline (2px)
- Hover: Gold color transition (200ms)

**Right Column (CTA)**
- Button: "Take the Diagnostic"
- Style: Gradient (Ember to Gold), 14px, 600 weight
- Padding: 12px 24px
- Border-radius: 2px
- Hover: Slight opacity increase, scale(1.02)

---

### Section 1.2: Hero
**Background:** Dark mode (#181818)
**Padding:** 120px horizontal, 160px vertical
**Text Alignment:** Center
**Glows:** Subtle ember glow top-right, gold glow bottom-left

**Metadata Line (JetBrains Mono)**
- Font: JetBrains Mono, 300, 14px
- Color: Gold (#C4A574)
- Text: "AI Systems Builder · Real Estate Operator · Professional Dancer"
- Spacing: 24px below this line

**Main Headline**
- Font: Playfair Display, 700, 64px
- Color: Parchment (#FAF9F6)
- Text: "Watson Saintsulne"
- Letter-spacing: -0.5px
- Spacing: 20px below

**Gradient Bar**
- Height: 3px
- Width: 80px
- Gradient: linear-gradient(135deg, #AD5038, #C4A574)
- Centered below headline
- Spacing: 32px below

**Brand Tagline**
- Font: Cormorant Garamond, italic, 400, 32px
- Color: Gold (#C4A574)
- Text: "Division Dilutes. Clarity Compounds."
- Spacing: 24px below

**Subtitle**
- Font: Source Sans 3, 400, 18px
- Color: Parchment (#FAF9F6)
- Max-width: 720px
- Line-height: 1.6
- Text: "Helping multi-gifted solo founders stop living divided and start living defined — using AI to buy back time so their work compounds and their life stays whole."
- Spacing: 48px below

**CTA Section**
- Layout: 2 buttons, centered, 20px gap
- Button 1: "Take the Division Diagnostic"
  - Style: Gradient (Ember to Gold)
  - Font: Source Sans 3, 600, 14px
  - Padding: 14px 32px
  - Border-radius: 2px
  - Link to: /diagnostic (or external URL when live)
- Button 2: "Subscribe to Undivided"
  - Style: Outline (2px border in Gold), transparent background
  - Font: Source Sans 3, 600, 14px
  - Padding: 14px 32px
  - Border-radius: 2px
  - Hover: Fill with Gold background, text Ember
  - Link to: /undivided

---

### Section 1.3: About/Story
**Background:** Cream (#FAF9F6) with diamond crosshatch overlay (2-4% opacity)
**Padding:** 80px horizontal, 120px vertical
**Layout:** 2-column grid (50% left, 50% right), 60px gap

**Left Column: Visual (Image + Metadata Bar)**
- Image: Headshot photograph
  - Dimensions: 400x500px (responsive)
  - Border: Corner accent brackets (12px)
  - Gradient overlay at bottom (fade to dark, 80px height)

- Metadata Bar (inside gradient overlay):
  - Position: Absolute, bottom 20px, left 20px
  - Font: Source Sans 3, 600, 16px
  - Color: Parchment
  - Text: "Watson Saintsulne / Philadelphia, PA"

- WS Monogram Watermark:
  - Position: Absolute, bottom-right corner
  - Opacity: 8%
  - Size: 200px

- Accent Bar:
  - Position: Left edge of image
  - Width: 4px
  - Height: Full image height
  - Color: Ember (#AD5038)

**Right Column: Content**
- Section Tag:
  - Font: JetBrains Mono, 600, 12px
  - Color: Ember
  - Text: "THE STORY"
  - Spacing: 12px below

- Headline:
  - Font: Playfair Display, 700, 48px
  - Color: #181818
  - Text: "From Fired and Broken to Faith-Fueled and Fully Expressed"
  - Line-height: 1.3
  - Spacing: 32px below

- Story Paragraphs:
  - Font: Crimson Pro, 400, 18px
  - Color: #404040
  - Line-height: 1.8
  - Text (paragraph 1): "In November 2020, I was fired from a corporate banking job. Fourteen months later, I was robbed at gunpoint. Those weren't setbacks. They were redirects. I rededicated my life to Christ and committed to building something different — aligned work, integrated identity, systems that actually honor the whole person."
  - Spacing: 20px between paragraphs
  - Text (paragraph 2): [PLACEHOLDER: 1-2 more paragraphs on Watson's journey to founding Edenville Labs and LPM. Focus on transition from crisis to mission, faith-driven decision-making, and commitment to teaching others.]
  - Spacing: 32px below paragraphs

- Quote Block:
  - Font: Cormorant Garamond, italic, 400, 28px
  - Color: #181818
  - Left border: 4px Ember (#AD5038) fading to Gold (#C4A574)
  - Padding: 20px left, 20px top/bottom
  - Background: Parchment (#EEE9E0) at 50% opacity
  - Text: "If you can change your mind, you can change your life."
  - Spacing: 32px below

- Stats Row (4-column grid):
  - Stat 1:
    - Number: "6-Figure" (gradient text Ember→Gold)
    - Font: Playfair Display, 600, 32px
    - Label: "Real Estate Operator"
    - Font: Source Sans 3, 400, 14px, #606060
  - Stat 2:
    - Number: "10+" (gradient text)
    - Label: "Years Professional Dance"
  - Stat 3:
    - Number: "D5" (gradient text)
    - Label: "Signature Method"
  - Stat 4:
    - Number: "AI-First" (gradient text)
    - Label: "Operating System"

---

### Section 1.4: D5 Method
**Background:** Dark mode (#181818)
**Padding:** 80px horizontal, 120px vertical

- Section Tag:
  - Font: JetBrains Mono, 600, 12px
  - Color: Gold
  - Text: "SIGNATURE FRAMEWORK"

- Title:
  - Font: Playfair Display, 700, 56px
  - Color: Parchment
  - Text: "The D5 Method"
  - Spacing: 16px below

- Subtitle:
  - Font: Cormorant Garamond, italic, 400, 24px
  - Color: Gold
  - Text: "Five decisions that turn scattered operators into aligned builders"
  - Spacing: 64px below

- 5-Column Card Grid (5 cards, 20px gap):

  **Card 1: D1 Decide**
  - Accent Border: Top 4px, Ember (#AD5038)
  - Header Tag: "D1" (Font: Playfair Display, 700, 28px, Ember)
  - Title: "Decide" (Font: Playfair Display, 600, 24px, Parchment)
  - Core Message: "Define the mission. Delete the noise. Declare the standard." (Font: Cormorant Garamond, italic, 18px, Gold)
  - Pillar: "Clarity" (Font: Source Sans 3, 400, 12px, #808080)
  - Background: #0D1117
  - Corner accents: Top-left and bottom-right

  **Card 2: D2 Design**
  - Accent Border: Top 4px, Gold
  - Header Tag: "D2" (Playfair Display, 700, 28px, Gold)
  - Title: "Design"
  - Core Message: "Draft the week. Discipline the day. Defend the deep work."
  - Pillar: "Structure"
  - Background: #0D1117
  - Corner accents

  **Card 3: D3 Delegate**
  - Accent Border: Top 4px, Sage (placeholder green — [EXACT HEX CODE NEEDED from watson-brand-guidelines])
  - Header Tag: "D3" (Playfair Display, 700, 28px, Sage)
  - Title: "Delegate"
  - Core Message: "Automate the admin. Offload the overload. Return the time."
  - Pillar: "Leverage"
  - Background: #0D1117
  - Corner accents

  **Card 4: D4 Do**
  - Accent Border: Top 4px, Slate (placeholder blue — [EXACT HEX CODE NEEDED])
  - Header Tag: "D4" (Playfair Display, 700, 28px, Slate)
  - Title: "Do"
  - Core Message: "Execute with discipline. Ship the work. Close the gap."
  - Pillar: "Action"
  - Background: #0D1117
  - Corner accents

  **Card 5: D5 Demonstrate**
  - Accent Border: Top 4px, Ember-light (placeholder — [EXACT HEX CODE NEEDED])
  - Header Tag: "D5" (Playfair Display, 700, 28px, Ember-light)
  - Title: "Demonstrate"
  - Core Message: "Document the journey. Share the receipts. Prove the path."
  - Pillar: "Proof"
  - Background: #0D1117
  - Corner accents

---

### Section 1.5: Integrated Founder
**Background:** Warm White (#F5F2ED) with diamond crosshatch overlay (2-4% opacity)
**Padding:** 80px horizontal, 120px vertical

- Section Tag (invisible/spacer): None
- Title:
  - Font: Playfair Display, 700, 48px
  - Color: #181818
  - Text: "One Mission. Many Expressions."
  - Spacing: 16px below

- Subtitle:
  - Font: Cormorant Garamond, italic, 400, 24px
  - Color: Ember
  - Text: "Alignment Over Amputation"
  - Spacing: 64px below

- 3-Column Card Grid (3 cards, 40px gap):

  **Card 1: AI Systems Builder**
  - Corner accent brackets (top-left, bottom-right)
  - Tag: "Edenville Labs" (Slate color pill, JetBrains Mono, 12px, 600)
  - Icon badge: [PLACEHOLDER — gradient icon representing AI/systems, 60px)
  - Title: "AI Systems Builder" (Playfair Display, 600, 24px, #181818)
  - Description: [PLACEHOLDER — 2-3 sentences on Watson's AI systems work, tools built, clients served]
  - Font: Source Sans 3, 400, 16px, #606060
  - CTA: "Learn more" (text link, Ember color, underline on hover)

  **Card 2: Real Estate Operator**
  - Corner accent brackets
  - Tag: "Covenant Group" (Ember color pill, JetBrains Mono, 12px, 600)
  - Icon badge: [PLACEHOLDER — real estate/property icon, 60px]
  - Title: "Real Estate Operator" (Playfair Display, 600, 24px)
  - Description: [PLACEHOLDER — 2-3 sentences on Covenant Real Estate Investment Group, wholesaling, deals, impact]
  - Font: Source Sans 3, 400, 16px
  - CTA: "Learn more"

  **Card 3: Professional Dancer**
  - Corner accent brackets
  - Tag: "@philadoppio" (Gold color pill, JetBrains Mono, 12px, 600)
  - Icon badge: [PLACEHOLDER — dance/movement icon, 60px]
  - Title: "Professional Dancer" (Playfair Display, 600, 24px)
  - Description: [PLACEHOLDER — 2-3 sentences on salsa/bachata, performances, community, Philadelphia dance scene]
  - Font: Source Sans 3, 400, 16px
  - CTA: "Learn more"

---

### Section 1.6: Ecosystem
**Background:** Dark mode (#181818)
**Padding:** 80px horizontal, 120px vertical

- Section Tag:
  - Font: JetBrains Mono, 600, 12px
  - Color: Gold
  - Text: "FROM DIAGNOSIS TO MASTERY"

- Title:
  - Font: Playfair Display, 700, 48px
  - Color: Parchment
  - Text: "The Ecosystem"
  - Spacing: 64px below

- 5-Step Funnel (vertical stack, 40px gap, left-aligned):

  **Step 01: Division Diagnostic**
  - Number badge: "01" (Playfair Display, 700, 32px, Ember)
  - Price tag: "FREE" (JetBrains Mono, 600, 12px, Ember background, Parchment text)
  - Title: "Division Diagnostic" (Playfair Display, 600, 24px, Parchment)
  - Description: "Assess the hidden cost of operating divided. Discover your Division Score and get personalized recommendations." (Source Sans 3, 400, 16px, #B0B0B0)
  - Status: "Coming Soon" (Cormorant Garamond italic, 16px, Gold)
  - Spacing: 20px below

  **Step 02: Undivided Newsletter**
  - Number badge: "02" (Playfair Display, 700, 32px, Gold)
  - Price tag: "FREE" (JetBrains Mono, 600, 12px, Gold background, #181818 text)
  - Title: "Undivided Newsletter" (Playfair Display, 600, 24px, Parchment)
  - Description: "2 minutes of true value on Tuesdays. One idea, one real example, one thing you can do this week." (Source Sans 3, 400, 16px, #B0B0B0)
  - CTA: "Subscribe Now" (outline button, Gold border, Parchment text)
  - Link to: /undivided

  **Step 03: AI Performance Studio**
  - Number badge: "03" (Playfair Display, 700, 32px, Sage)
  - Price tag: "FREE" (JetBrains Mono, 600, 12px, Sage background)
  - Title: "AI Performance Studio" (Playfair Display, 600, 24px, Parchment)
  - Description: "Hands-on training on the AI tools Watson uses to run multiple businesses alone. Templates, workflows, case studies." (Source Sans 3, 400, 16px, #B0B0B0)
  - Status: "Coming Soon"
  - Spacing: 20px below

  **Step 04: Life Performance OS**
  - Number badge: "04" (Playfair Display, 700, 32px, Slate)
  - Price tag: "PAID" (JetBrains Mono, 600, 12px, Slate background)
  - Title: "Life Performance OS" (Playfair Display, 600, 24px, Parchment)
  - Description: "The operating system that lets you run your whole life with intention. Weekly structures, accountability, integration frameworks." (Source Sans 3, 400, 16px, #B0B0B0)
  - Status: "Coming Soon"
  - Spacing: 20px below

  **Step 05: Life Performance Mastery**
  - Number badge: "05" (Playfair Display, 700, 32px, Ember-light)
  - Price tag: "APPLICATION" (JetBrains Mono, 600, 12px, Ember background)
  - Title: "Life Performance Mastery" (Playfair Display, 600, 24px, Parchment)
  - Description: "Personalized coaching and implementation for founders who are ready to stop living divided. 1:1 guidance, custom systems, ongoing support." (Source Sans 3, 400, 16px, #B0B0B0)
  - Status: "Coming Soon"

---

### Section 1.7: YouTube/Content
**Background:** Cream (#FAF9F6) with diamond crosshatch overlay (2-4% opacity)
**Padding:** 80px horizontal, 120px vertical

- Section Tag:
  - Font: JetBrains Mono, 600, 12px
  - Color: Ember
  - Text: "RECEIPTS OVER TALK"

- Title:
  - Font: Playfair Display, 700, 48px
  - Color: #181818
  - Text: "Built By One. Backed By Systems."
  - Spacing: 16px below

- Subtitle:
  - Font: Cormorant Garamond, italic, 400, 20px
  - Color: #606060
  - Text: "Every video proves I don't just teach AI systems—I run my businesses with them."
  - Spacing: 64px below

- 3-Column Video Card Grid (3 cards, 40px gap):

  **Card Structure (repeat 3x):**
  - Thumbnail container: 400x225px
    - Background: Dark gradient placeholder
    - Play button overlay (centered, 60px diameter, Ember background, white play icon)
    - Corner accents (top-left, bottom-right)
  - Episode badge (top-left, inside thumbnail):
    - Font: JetBrains Mono, 600, 12px
    - Background: Ember with 90% opacity
    - Text: "Ep. 01" [increment for each card]
    - Padding: 6px 12px
  - Category badge (top-right, inside thumbnail):
    - Font: JetBrains Mono, 600, 12px
    - Background: Gold with 90% opacity
    - Text: [PLACEHOLDER — category like "AI Systems" or "Founder OS"]
  - Title (below thumbnail):
    - Font: Playfair Display, 600, 18px
    - Color: #181818
    - Text: [PLACEHOLDER — 2-5 word video titles]
    - Max-width: card width
  - Metadata (below title):
    - Font: JetBrains Mono, 400, 12px
    - Color: #808080
    - Text: "[PLACEHOLDER duration] • [PLACEHOLDER upload date]"
  - Spacing: 20px below card

- CTA Section (centered, below grid):
  - Button: "Watch on YouTube"
  - Style: Gradient (Ember to Gold)
  - Font: Source Sans 3, 600, 14px
  - Padding: 14px 32px
  - Link to: [PLACEHOLDER — YouTube channel URL]

---

### Section 1.8: B2B Consulting
**Background:** Dark surface mode (#0D1117)
**Padding:** 80px horizontal, 120px vertical

- Section Tag:
  - Font: JetBrains Mono, 600, 12px
  - Color: Gold
  - Text: "B2B SERVICES"

- Title:
  - Font: Playfair Display, 700, 48px
  - Color: Parchment
  - Text: "AI Implementation That Actually Gets Installed"
  - Spacing: 16px below

- Subtitle:
  - Font: Cormorant Garamond, italic, 400, 20px
  - Color: Gold
  - Text: "For decision-makers at $10M+ companies who know AI is necessary but aren't sure how to actually build it."
  - Spacing: 64px below

- 3-Column Service Tier Grid (3 cards, 40px gap):

  **Tier 1: Discovery Call**
  - Accent bar: Top 4px, Gold
  - Price: "Free" (Playfair Display, 600, 28px, Gold)
  - Duration: "[PLACEHOLDER time]" (Source Sans 3, 400, 14px, #B0B0B0)
  - Description: [PLACEHOLDER — 3-4 sentences on discovery call structure, what's explored, outcomes expected]
  - Font: Source Sans 3, 400, 16px, #B0B0B0
  - Bullet points: [PLACEHOLDER — 3 key conversation topics]
  - CTA: "Book a Call" (gradient button)
  - Corner accents

  **Tier 2: AI Audit & Blueprint**
  - Accent bar: Top 4px, Ember
  - Price: "Scoped" (Playfair Display, 600, 28px, Ember)
  - Duration: "[PLACEHOLDER time/investment]"
  - Description: [PLACEHOLDER — comprehensive audit, workflow assessment, 90-day blueprint]
  - Font: Source Sans 3, 400, 16px
  - Bullet points: [PLACEHOLDER — what's included]
  - CTA: "Request Proposal"
  - Corner accents

  **Tier 3: Custom Build & Advisory**
  - Accent bar: Top 4px, Sage
  - Price: "$500-$5K+" (Playfair Display, 600, 28px, Sage)
  - Duration: "Ongoing" (Source Sans 3, 400, 14px)
  - Description: [PLACEHOLDER — full implementation, hands-on training, weekly check-ins]
  - Font: Source Sans 3, 400, 16px
  - Bullet points: [PLACEHOLDER — custom scope]
  - CTA: "Let's Build"
  - Corner accents

---

### Section 1.9: Newsletter CTA
**Background:** Cream (#FAF9F6) with diamond crosshatch overlay (2-4% opacity)
**Padding:** 80px horizontal, 100px vertical

- Main Container: Centered, max-width 600px
  - Corner accents: All four corners

- Title:
  - Font: Playfair Display, 700, 48px
  - Color: #181818
  - Text: "Undivided."
  - Period: Ember color, same size as text
  - Spacing: 12px below

- Tagline:
  - Font: Cormorant Garamond, italic, 400, 24px
  - Color: #606060
  - Text: "2 minutes of true value on Tuesdays"
  - Spacing: 32px below

- Email Input:
  - Placeholder: "you@example.com"
  - Font: Source Sans 3, 400, 16px
  - Background: White
  - Border: 2px, Gold
  - Padding: 14px 16px
  - Border-radius: 2px
  - Width: 100%
  - Spacing: 12px below

- Subscribe Button:
  - Font: Source Sans 3, 600, 14px
  - Style: Gradient (Ember to Gold)
  - Padding: 14px 32px
  - Border-radius: 2px
  - Width: 100%
  - Hover: Slight scale/shadow

---

### Section 1.10: Footer
**Background:** Dark mode (#181818)
**Padding:** 60px horizontal, 80px vertical

- Header Row (centered):
  - WS Monogram (40x40px)
  - Spacing: 20px below

- Brand Statement:
  - Font: Cormorant Garamond, italic, 400, 20px
  - Color: Gold
  - Text: "Division Dilutes. Clarity Compounds."
  - Spacing: 60px below

- Content Grid (3 columns, 60px gap):

  **Column 1: Connect**
  - Heading: "Connect" (Playfair Display, 600, 16px, Parchment)
  - Links (Source Sans 3, 400, 14px, #B0B0B0, Parchment on hover):
    - YouTube
    - LinkedIn
    - X / Twitter
    - Instagram
  - Spacing: 20px between links

  **Column 2: Ecosystem**
  - Heading: "Ecosystem" (Playfair Display, 600, 16px, Parchment)
  - Links (Source Sans 3, 400, 14px, #B0B0B0):
    - Division Diagnostic
    - Undivided Newsletter
    - AI Performance Studio
    - Life Performance OS

  **Column 3: Work With Me**
  - Heading: "Work With Me" (Playfair Display, 600, 16px, Parchment)
  - Links:
    - Discovery Call
    - AI Consulting
    - Speaking
    - Partnerships

- Footer Bottom (centered):
  - Spacing: 60px above this section
  - Divider: 2px line, #404040
  - Spacing: 20px below divider
  - Copyright: "© 2026 Watson Saintsulne · Edenville Labs LLC · Philadelphia, PA" (JetBrains Mono, 300, 12px, #808080)
  - Tagline: "Built by one. Backed by systems." (Cormorant Garamond, italic, 400, 14px, Gold)

---

## Page 2: About (/about)

### Section 2.1: Hero
**Background:** Dark mode (#181818)
**Padding:** 80px horizontal, 100px vertical

- Title:
  - Font: Playfair Display, 700, 56px
  - Color: Parchment
  - Text: "About Watson"
  - Spacing: 20px below

- Subtitle:
  - Font: Cormorant Garamond, italic, 400, 24px
  - Color: Gold
  - Text: "Multi-gifted founder building systems for integrated living"
  - Spacing: 40px below

- Opening Statement:
  - Font: Source Sans 3, 400, 18px
  - Color: #B0B0B0
  - Max-width: 720px
  - Text: [PLACEHOLDER — 2-3 sentences on Watson's core identity, why he built LPM, the problem he solves]

---

### Section 2.2: Extended Bio / Story
**Background:** Cream (#FAF9F6) with crosshatch
**Padding:** 80px horizontal, 120px vertical

- Section Layout: 2-column (60% text, 40% images)

- Text Column:
  - Font: Crimson Pro, 400, 18px
  - Color: #404040
  - Line-height: 1.8
  - Paragraphs: [PLACEHOLDER — 4-6 paragraphs covering:]
    - Early life / formative experiences
    - Banking career and firing (Nov 2020)
    - The robbery and spiritual rededication (13 months later)
    - Founding Edenville Labs and Covenant Group
    - Starting professional dance journey
    - Vision for Life Performance Mastery
  - Spacing: 20px between paragraphs

- Image Column:
  - 2-3 lifestyle/candid photos
  - Corner accents on main image
  - Images showcasing Watson in different contexts (office, dance, real estate)
  - [PLACEHOLDER — actual images needed]

---

### Section 2.3: Professional Timeline
**Background:** Dark mode (#181818)
**Padding:** 80px horizontal, 120px vertical

- Title:
  - Font: Playfair Display, 700, 40px
  - Color: Parchment
  - Text: "Professional Timeline"
  - Spacing: 60px below

- Vertical Timeline (left-aligned):

  **Event 1: [PLACEHOLDER YEAR]**
  - Year badge: Left side, Ember background, 40px width, centered text
  - Title: [PLACEHOLDER event/milestone] (Playfair Display, 600, 18px, Parchment)
  - Description: [PLACEHOLDER — 1-2 sentences] (Source Sans 3, 400, 16px, #B0B0B0)
  - Spacing: 40px below event
  - Timeline connector: Vertical line (2px, Gold)

  [PLACEHOLDER — repeat 5-8 more timeline events covering major milestones]

---

### Section 2.4: Faith Journey
**Background:** Warm White (#F5F2ED) with crosshatch
**Padding:** 80px horizontal, 120px vertical

- Section Tag:
  - Font: JetBrains Mono, 600, 12px
  - Color: Ember
  - Text: "FAITH & CALLING"

- Title:
  - Font: Playfair Display, 700, 40px
  - Color: #181818
  - Text: "A Life Rededicated"
  - Spacing: 32px below

- Opening:
  - Font: Cormorant Garamond, italic, 400, 20px
  - Color: Ember
  - Text: [PLACEHOLDER — 1 sentence on faith as foundation of LPM]
  - Spacing: 32px below

- Core Text:
  - Font: Crimson Pro, 400, 18px
  - Color: #404040
  - Line-height: 1.8
  - Text: [PLACEHOLDER — 2-3 paragraphs on:]
    - Faith redirection (post-robbery)
    - How faith shapes business decisions and values
    - Integration of faith principles (stewardship, calling, grace, discipline, integrity)
    - Psalm 86:11 reference ("Give me an undivided heart") and connection to LPM
  - Spacing: 20px between paragraphs

- Key Principle Quote:
  - Font: Playfair Display, 600, 32px
  - Color: #181818
  - Left border: 4px Ember fading to Gold
  - Background: Parchment at 50% opacity
  - Padding: 20px
  - Text: "Stewardship of the whole. Not performance for the world—faithfulness to the calling." [PLACEHOLDER — adjust to Watson's actual words/convictions]

---

### Section 2.5: Photo Gallery
**Background:** Dark mode (#181818)
**Padding:** 80px horizontal, 120px vertical

- Title:
  - Font: Playfair Display, 700, 40px
  - Color: Parchment
  - Text: "Visual Story"
  - Spacing: 64px below

- 3-Column Photo Grid (40px gap):
  - [PLACEHOLDER IMAGE 1] — Professional headshot (400x500px, corner accents)
  - [PLACEHOLDER IMAGE 2] — Dance/movement (400x500px, corner accents)
  - [PLACEHOLDER IMAGE 3] — Real estate/business context (400x500px, corner accents)
  - [PLACEHOLDER IMAGE 4+] — Additional lifestyle photos as available

---

### Section 2.6: Press Kit
**Background:** Cream (#FAF9F6) with crosshatch
**Padding:** 80px horizontal, 120px vertical

- Title:
  - Font: Playfair Display, 700, 40px
  - Color: #181818
  - Text: "Press Kit"
  - Spacing: 60px below

- Bio — 50 Words:
  - Heading: "50-Word Bio" (Playfair Display, 600, 18px, Ember)
  - Copy box: Parchment background, border 2px Gold, padding 20px
  - Font: Source Sans 3, 400, 14px, #404040
  - Text: [PLACEHOLDER — 50-word journalist-friendly bio]
  - Copy button: "Copy to clipboard" (outline)

- Bio — 100 Words:
  - Heading: "100-Word Bio" (Playfair Display, 600, 18px, Ember)
  - Copy box: Same styling
  - Text: [PLACEHOLDER — 100-word extended bio]
  - Copy button

- Bio — 250 Words:
  - Heading: "250-Word Bio" (Playfair Display, 600, 18px, Ember)
  - Copy box: Same styling
  - Text: [PLACEHOLDER — 250-word comprehensive bio]
  - Copy button

- Downloadable Assets:
  - Heading: "Logo & Assets" (Playfair Display, 600, 18px, Ember)
  - Download links (grid or list):
    - WS Monogram (PNG, 300x300px) [PLACEHOLDER link]
    - Headshot (JPG, 300dpi, 400x500px) [PLACEHOLDER link]
    - Gradient Logo (PNG) [PLACEHOLDER link]
  - Font: Source Sans 3, 400, 14px
  - Hover: Gold color

---

### Section 2.7: Work With Me CTA
**Background:** Dark mode (#181818)
**Padding:** 60px horizontal, 100px vertical

- Centered container:
  - Title: "Ready to work together?" (Playfair Display, 700, 40px, Parchment)
  - Spacing: 16px below
  - Subtitle: "Explore AI consulting, speaking engagements, or partnership opportunities." (Source Sans 3, 400, 16px, #B0B0B0)
  - Spacing: 32px below
  - Two buttons:
    - "Book a Discovery Call" (gradient)
    - "Send a Message" (outline)
    - Link to: /consulting or contact form

---

## Page 3: Newsletter Landing (/undivided)

### Section 3.1: Hero
**Background:** Cream (#FAF9F6) with diamond crosshatch
**Padding:** 100px horizontal, 140px vertical

- Main container: Centered, max-width 800px, corner accents all four corners

- Title:
  - Font: Playfair Display, 600, 72px
  - Color: #181818
  - Text: "Undivided."
  - Period: Ember, same size
  - Spacing: 20px below

- Tagline:
  - Font: Cormorant Garamond, italic, 400, 32px
  - Color: Gold
  - Text: "2 minutes of true value on Tuesdays"
  - Spacing: 24px below

- Description:
  - Font: Source Sans 3, 400, 18px
  - Color: #404040
  - Line-height: 1.6
  - Text: "One idea. One real example. One thing you can do this week to stop living divided and start living defined. Every Tuesday, under 500 words."
  - Spacing: 48px below

---

### Section 3.2: Beehiiv Embed
**Position:** Center of Section 3.1
**Width:** 100% (max 500px)

- Beehiiv subscription form embed
- [PLACEHOLDER — Watson to provide embed code]
- Form styling: Matches LPM aesthetic (Source Sans 3, proper spacing)
- CTA button: Gradient (Ember to Gold)

---

### Section 3.3: What to Expect
**Background:** Dark mode (#181818)
**Padding:** 80px horizontal, 120px vertical

- Title:
  - Font: Playfair Display, 700, 40px
  - Color: Parchment
  - Text: "What to Expect"
  - Spacing: 60px below

- 3-Column Structure Grid (40px gap):

  **Column 1: The Thought**
  - Icon: [PLACEHOLDER — lightbulb or thinking icon, 60px, Gold]
  - Title: "The Thought" (Playfair Display, 600, 20px, Parchment)
  - Description: "One idea worth thinking about. Grounded in strategy, psychology, or faith. Something that changes how you see the problem." (Source Sans 3, 400, 16px, #B0B0B0)
  - Corner accents (top-left, bottom-right)

  **Column 2: The Testimony**
  - Icon: [PLACEHOLDER — document or story icon, 60px, Ember]
  - Title: "The Testimony" (Playfair Display, 600, 20px, Parchment)
  - Description: "One real example from my week. How I used the idea. What happened. Why it matters. No corporate case studies—just the receipts." (Source Sans 3, 400, 16px, #B0B0B0)
  - Corner accents

  **Column 3: The Takeaway**
  - Icon: [PLACEHOLDER — checkmark or action icon, 60px, Gold]
  - Title: "The Takeaway" (Playfair Display, 600, 20px, Parchment)
  - Description: "One thing you can do this week. Specific. Actionable. Built to compound over time. No fluff—just the move." (Source Sans 3, 400, 16px, #B0B0B0)
  - Corner accents

---

### Section 3.4: Social Proof
**Background:** Warm White (#F5F2ED) with crosshatch
**Padding:** 80px horizontal, 120px vertical

- Centered container:
  - Avatar: Watson's headshot (80x80px, circular, corner accents)
  - Spacing: 20px below

- Name & Role:
  - Font: Playfair Display, 600, 20px
  - Color: #181818
  - Text: "Watson Saintsulne"
  - Spacing: 4px below

- Role:
  - Font: Source Sans 3, 400, 14px
  - Color: #606060
  - Text: "AI Systems Builder · Real Estate Operator · Professional Dancer"
  - Spacing: 20px below

- Testimonial:
  - Font: Crimson Pro, 400, 18px, italic
  - Color: #404040
  - Line-height: 1.6
  - Text: [PLACEHOLDER — 2-3 sentences on why Watson sends Undivided, what problem it solves, impact on readers]
  - Max-width: 600px

---

### Section 3.5: Footer CTA
**Background:** Dark mode (#181818)
**Padding:** 60px horizontal, 80px vertical

- Centered text:
  - Font: Playfair Display, 700, 32px
  - Color: Parchment
  - Text: "Ready to stop living divided?"
  - Spacing: 16px below

- Subtitle:
  - Font: Cormorant Garamond, italic, 400, 18px
  - Color: Gold
  - Text: "Join hundreds of founders building with intention."
  - Spacing: 32px below

- Email form (same as Section 3.2):
  - Input + Subscribe button
  - Width: 100% (max 500px)

---

## Page 4: Blog (/blog)

### Section 4.1: Hero
**Background:** Cream (#FAF9F6) with crosshatch
**Padding:** 80px horizontal, 100px vertical

- Title:
  - Font: Playfair Display, 700, 56px
  - Color: #181818
  - Text: "Insights"
  - Spacing: 16px below

- Subtitle:
  - Font: Cormorant Garamond, italic, 400, 20px
  - Color: #606060
  - Text: "Essays on faith, systems, AI, and integrated living."
  - Spacing: 40px below

---

### Section 4.2: Category Filters
**Background:** Same as Section 4.1
**Padding:** 0px horizontal (within hero padding), 32px vertical

- Filter pills (horizontal, wrap):
  - Pill 1: "All" (JetBrains Mono, 600, 12px, Ember background, Parchment text, active state)
  - Pill 2: "Faith & Growth"
  - Pill 3: "AI & Systems"
  - Pill 4: "Philosophy"
  - Pill 5: "Take Action"
  - Pill 6: "Build in Public"
  - Inactive state: Gold text, transparent background, Gold border
  - Hover: Gold background, Ember text
  - Spacing: 12px between pills

---

### Section 4.3: Blog Post Index
**Background:** Warm White (#F5F2ED) with crosshatch
**Padding:** 80px horizontal, 120px vertical

- Grid Layout: 2 or 3 columns (depending on screen size), 40px gap

- Post Card (repeat for each post):
  - Corner accents (top-left, bottom-right)
  - Category pill: JetBrains Mono, 600, 12px, [color varies by category]
    - "Faith & Growth" = Ember
    - "AI & Systems" = Gold
    - "Philosophy" = Sage
    - "Take Action" = Slate
    - "Build in Public" = Ember-light
  - Title: Playfair Display, 600, 24px, #181818
  - Excerpt: Source Sans 3, 400, 16px, #606060, 2 lines max, line-height 1.5
  - Metadata row (bottom of card):
    - Date: JetBrains Mono, 400, 12px, #808080
    - Read time: JetBrains Mono, 400, 12px, #808080
    - Example: "Mar 15, 2026 · 5 min read"
  - Link: Card is clickable (full link)

---

### Section 4.4: Load More / Pagination
**Background:** Same as Section 4.3
**Padding:** 0px horizontal (within section padding), 40px vertical

- Option A (if using load-more):
  - Button: "Load More Posts" (gradient)
  - Centered

- Option B (if using pagination):
  - Previous / Next buttons (outline)
  - Page numbers (text, no styling on current)

---

## Page 5: Blog Post Template (/blog/[slug])

### Section 5.1: Article Header
**Background:** Cream (#FAF9F6) with crosshatch
**Padding:** 60px horizontal, 80px vertical

- Category pill: JetBrains Mono, 600, 12px, [color by category]
- Spacing: 12px below

- Title:
  - Font: Playfair Display, 700, 56px
  - Color: #181818
  - Max-width: 800px
  - Line-height: 1.3
  - Spacing: 24px below

- Article metadata row:
  - Author: "By Watson Saintsulne" (Source Sans 3, 600, 14px, #404040)
  - WS monogram: Small (20x20px) to the left of author name
  - Spacing: 12px (between elements)
  - Divider: " · " (same color)
  - Date: JetBrains Mono, 400, 12px, #808080, "Mar 15, 2026"
  - Divider: " · "
  - Read time: JetBrains Mono, 400, 12px, #808080, "5 min read"
  - Spacing: 32px below metadata

- Featured image (optional):
  - Width: 100%
  - Max-width: 1000px
  - Corner accents
  - Caption: Source Sans 3, 400, 12px, #808080, italic (optional)

---

### Section 5.2: Article Body
**Background:** White (#FFFFFF)
**Padding:** 60px horizontal, 80px vertical (body text)
**Max-width:** 720px (centered)

- Font: Crimson Pro, 400, 18px
- Color: #404040
- Line-height: 1.8
- Paragraph spacing: 20px

- Heading hierarchy:
  - H2: Playfair Display, 600, 36px, #181818, spacing 32px above, 20px below
  - H3: Playfair Display, 500, 28px, #181818, spacing 24px above, 16px below
  - H4: Crimson Pro, 600, 20px, #181818

- Block quotes:
  - Font: Cormorant Garamond, italic, 400, 22px
  - Color: #181818
  - Left border: 4px Ember → Gold gradient
  - Background: Parchment at 50% opacity
  - Padding: 20px
  - Margin: 32px 0

- Inline code:
  - Font: JetBrains Mono, 400, 14px
  - Background: #F0F0F0
  - Padding: 3px 6px
  - Border-radius: 2px

- Code blocks:
  - Font: JetBrains Mono, 400, 13px
  - Background: #0D1117
  - Color: #C4A574
  - Padding: 16px
  - Border-radius: 2px
  - Overflow-x: auto
  - Margin: 20px 0

- Links:
  - Color: Ember
  - Text-decoration: underline
  - Hover: Gold
  - No external link icon (these are curated links within Watson's domain only)

- List styles:
  - Unordered: Bullet points, Crimson Pro
  - Ordered: Numbers, Crimson Pro
  - Nested: Proper indentation
  - Spacing: 12px between items

---

### Section 5.3: Share Buttons
**Background:** Warm White (#F5F2ED) with crosshatch
**Padding:** 40px (within Section 5.2 max-width)
**Position:** Below article body, above newsletter CTA

- Heading: "Share this post" (Playfair Display, 600, 18px, #181818)
- Spacing: 16px below

- Share buttons (horizontal row, 20px gap):
  - Twitter/X (text: "Share on X")
  - LinkedIn (text: "Share on LinkedIn")
  - Copy link (text: "Copy link")
  - Each: Source Sans 3, 600, 14px, outline button, Gold border, Ember text on hover

---

### Section 5.4: Newsletter CTA
**Background:** Parchment (#EEE9E0)
**Padding:** 40px
**Position:** Below share buttons (within max-width container)
**Corner accents:** All four corners

- Text: "Enjoying this? Get weekly essays like this in your inbox." (Source Sans 3, 400, 16px, #404040)
- Spacing: 16px below

- Subscribe form:
  - Email input (Source Sans 3, 400, 16px)
  - Button: "Subscribe" (gradient)

---

### Section 5.5: Related Posts
**Background:** Cream (#FAF9F6) with crosshatch
**Padding:** 80px horizontal, 120px vertical

- Heading: "Related Posts" (Playfair Display, 700, 32px, #181818)
- Spacing: 40px below

- 3-column card grid (40px gap):
  - [Same card structure as Section 4.3]
  - Show 3 related posts (sorted by category / date)

---

### Section 5.6: Article Footer
**Background:** Dark mode (#181818)
**Padding:** 60px horizontal, 80px vertical

- Author bio section (centered):
  - Avatar: Headshot (100x100px, circular, corner accents)
  - Spacing: 20px below

  - Name: Playfair Display, 600, 24px, Parchment
  - Role: Source Sans 3, 400, 14px, #B0B0B0
  - Text: "AI Systems Builder · Real Estate Operator · Professional Dancer"
  - Spacing: 16px below

  - Bio: Crimson Pro, 400, 16px, #B0B0B0
  - Text: [PLACEHOLDER — 2-3 sentences on Watson + value proposition]
  - Max-width: 600px
  - Line-height: 1.6
  - Spacing: 24px below

  - CTA: "Explore more" (outline button, Gold)
  - Link to: /about

---

### Sample Blog Posts (Placeholders)

Create 2-3 sample blog post pages with the above template structure:

**Sample Post 1:** [PLACEHOLDER]
- Title: [PLACEHOLDER — topic from one of the five pillars]
- Category: [PLACEHOLDER — choose from Faith & Growth, AI & Systems, etc.]
- Slug: /blog/[placeholder-slug-here]
- Content: [PLACEHOLDER — 800-1500 words with H2/H3 structure, quotes, examples]

**Sample Post 2:** [PLACEHOLDER]
- Title, category, slug, content as above

**Sample Post 3:** [PLACEHOLDER]

---

## Page 6: Uses Page (/uses)

### Section 6.1: Hero
**Background:** Cream (#FAF9F6) with crosshatch
**Padding:** 80px horizontal, 100px vertical

- Title:
  - Font: Playfair Display, 700, 56px
  - Color: #181818
  - Text: "What I Use"
  - Spacing: 16px below

- Personal Note:
  - Font: Cormorant Garamond, italic, 400, 20px
  - Color: #606060
  - Text: "Transparency on tools matters. These are the systems, software, and hardware I actually use to run multiple businesses as one person. No affiliate links, no spam—just the real stack."
  - Max-width: 720px
  - Spacing: 20px below

- Last Updated:
  - Font: JetBrains Mono, 300, 12px
  - Color: #808080
  - Text: "Last updated: [PLACEHOLDER date]"
  - Spacing: 60px below

---

### Section 6.2: AI Tools & Models
**Background:** Dark mode (#181818)
**Padding:** 60px horizontal, 80px vertical

- Section heading: "AI Tools & Models" (Playfair Display, 600, 32px, Parchment)
- Section accent bar: Top 4px, Gold
- Spacing: 40px below heading

- List of tools (vertical stack, 20px gap):

  **Tool 1: [PLACEHOLDER — name]**
  - Name (bold): Source Sans 3, 600, 16px, Parchment
  - One-line description: Source Sans 3, 400, 14px, #B0B0B0
  - Optional link: Ember text, underline on hover
  - Example structure:
    ```
    Claude 3.5 Sonnet
    Multi-modal AI assistant for thinking, coding, research, and content generation.
    anthropic.com →
    ```

  [PLACEHOLDER — add 5-8 more AI tools/models with same structure]

---

### Section 6.3: Hardware
**Background:** Warm White (#F5F2ED) with crosshatch
**Padding:** 60px horizontal, 80px vertical

- Section heading: "Hardware" (Playfair Display, 600, 32px, #181818)
- Section accent bar: Top 4px, Ember
- Spacing: 40px below

- List of hardware (same structure as Section 6.2):
  [PLACEHOLDER — 5-10 hardware items: Mac mini, monitor, keyboard, mouse, headphones, microphone, camera, etc.]

---

### Section 6.4: Software & Apps
**Background:** Dark mode (#181818)
**Padding:** 60px horizontal, 80px vertical

- Section heading: "Software & Apps" (Playfair Display, 600, 32px, Parchment)
- Section accent bar: Top 4px, Sage
- Spacing: 40px below

- Categories (if needed):
  - Productivity
  - Design
  - Communication
  - Development
  - Finance

- List of tools (same structure):
  [PLACEHOLDER — 10-15 software/apps: Figma, Slack, Linear, VS Code, Finder, Cal.com, Stripe, etc.]

---

### Section 6.5: Productivity Systems
**Background:** Cream (#FAF9F6) with crosshatch
**Padding:** 60px horizontal, 80px vertical

- Section heading: "Productivity Systems" (Playfair Display, 600, 32px, #181818)
- Section accent bar: Top 4px, Slate
- Spacing: 40px below

- List of systems (same structure):
  [PLACEHOLDER — 5-8 items: Daily standup format, Weekly review template, D5 Method framework, etc.]

---

### Section 6.6: Content Creation Stack
**Background:** Dark mode (#181818)
**Padding:** 60px horizontal, 80px vertical

- Section heading: "Content Creation Stack" (Playfair Display, 600, 32px, Parchment)
- Section accent bar: Top 4px, Gold
- Spacing: 40px below

- List of tools:
  [PLACEHOLDER — recording, editing, design, hosting: ScreenFlow, Final Cut Pro, Canva, YouTube Studio, Beehiiv, etc.]

---

### Section 6.7: Real Estate Tools
**Background:** Warm White (#F5F2ED) with crosshatch
**Padding:** 60px horizontal, 80px vertical

- Section heading: "Real Estate Tools" (Playfair Display, 600, 32px, #181818)
- Section accent bar: Top 4px, Ember-light
- Spacing: 40px below

- List of tools:
  [PLACEHOLDER — real estate specific: MLS, property analysis tools, CRM, deal tracking, etc.]

---

### Section 6.8: Dance & Fitness
**Background:** Dark mode (#181818)
**Padding:** 60px horizontal, 80px vertical

- Section heading: "Dance & Fitness" (Playfair Display, 600, 32px, Parchment)
- Section accent bar: Top 4px, Sage
- Spacing: 40px below

- List of items:
  [PLACEHOLDER — dance shoes, fitness equipment, training apps, music software, etc.]

---

### Section 6.9: Footer
**Background:** Same as last section
**Padding:** 40px horizontal, 60px vertical

- Centered text:
  - Font: Source Sans 3, 400, 14px
  - Color: #B0B0B0
  - Text: "Questions about any of these tools? [PLACEHOLDER — contact link or email]"

---

## Page 7: Speaking Page (/speaking)

### Section 7.1: Hero
**Background:** Dark mode (#181818)
**Padding:** 80px horizontal, 100px vertical

- Tagline:
  - Font: Cormorant Garamond, italic, 400, 28px
  - Color: Gold
  - Text: "Division Dilutes. Clarity Compounds."
  - Spacing: 20px below

- Title:
  - Font: Playfair Display, 700, 56px
  - Color: Parchment
  - Text: "Speaking"
  - Spacing: 16px below

- Subtitle:
  - Font: Source Sans 3, 400, 18px
  - Color: #B0B0B0
  - Text: "Founder conferences, corporate events, community workshops. Let's talk about building with intention."
  - Max-width: 720px
  - Spacing: 48px below

- CTA Button:
  - Text: "Book a Speaking Inquiry"
  - Style: Gradient (Ember to Gold)
  - Link to: [PLACEHOLDER — contact form or inquiry email]

---

### Section 7.2: Speaking Topics
**Background:** Cream (#FAF9F6) with crosshatch
**Padding:** 80px horizontal, 120px vertical

- Section heading: "Speaking Topics" (Playfair Display, 700, 40px, #181818)
- Spacing: 60px below

- 2x2 grid of topic cards (40px gap):

  **Card 1: AI for Solo Founders**
  - Corner accents
  - Category tag: "90 minutes" (JetBrains Mono, 12px, 600, Ember background)
  - Title: "AI for Solo Founders" (Playfair Display, 600, 24px, #181818)
  - Description: [PLACEHOLDER — 3-4 sentences on topic content, core questions answered, takeaways]
    - Font: Source Sans 3, 400, 16px, #606060
  - Key points (bulleted, 3 items):
    - [PLACEHOLDER — e.g., "How to use AI to scale without scaling headcount"]
    - Font: Source Sans 3, 400, 14px, #606060

  **Card 2: The D5 Method**
  - Category tag: "75 minutes"
  - Title: "The D5 Method: Five Decisions for Integrated Leadership"
  - Description: [PLACEHOLDER]
  - Key points: [PLACEHOLDER]

  **Card 3: Identity Incarceration**
  - Category tag: "60 minutes"
  - Title: "Identity Incarceration: Breaking Free from the Single-Title Trap"
  - Description: [PLACEHOLDER — the problem of being "put in a box", cost of fragmentation, path to integration]
  - Key points: [PLACEHOLDER]

  **Card 4: Building in Public as a Multi-Gifted Operator**
  - Category tag: "60 minutes"
  - Title: "Building in Public as a Multi-Gifted Operator"
  - Description: [PLACEHOLDER — how to share your full self without diluting your brand, managing multiple audiences]
  - Key points: [PLACEHOLDER]

---

### Section 7.3: Past Events
**Background:** Dark mode (#181818)
**Padding:** 80px horizontal, 120px vertical

- Section heading: "Past Events" (Playfair Display, 700, 40px, Parchment)
- Spacing: 40px below

- Status text:
  - Font: Cormorant Garamond, italic, 400, 20px
  - Color: Gold
  - Text: "Coming soon — building the event archive now."
  - Spacing: 60px below

- Placeholder for event cards (when available):
  - Future structure: Grid of past events with date, venue, topic, audience size

---

### Section 7.4: Cal.com Booking Embed
**Background:** Warm White (#F5F2ED) with crosshatch
**Padding:** 80px horizontal, 120px vertical

- Centered container:
  - Section heading: "Book a Discovery Call" (Playfair Display, 700, 40px, #181818)
  - Spacing: 16px below
  - Subtitle: "15 minutes to explore speaking opportunities, collaboration ideas, or consulting scope." (Source Sans 3, 400, 16px, #606060)
  - Spacing: 40px below

- Cal.com embed:
  - [PLACEHOLDER — Watson to provide embed code]
  - Width: 100% (max 800px)
  - Calendar view or scheduling form

---

### Section 7.5: Testimonials
**Background:** Dark mode (#181818)
**Padding:** 80px horizontal, 120px vertical

- Section heading: "What Audiences Say" (Playfair Display, 700, 40px, Parchment)
- Spacing: 60px below

- Status text:
  - Font: Cormorant Garamond, italic, 400, 20px
  - Color: Gold
  - Text: "Testimonials coming after first speaking engagements."
  - Spacing: 60px below

- Placeholder for testimonial cards (when available):
  - Future structure: 3-column grid with headshot, quote, name, title, company

---

### Section 7.6: Media Kit
**Background:** Cream (#FAF9F6) with crosshatch
**Padding:** 60px horizontal, 80px vertical

- Centered text:
  - Font: Source Sans 3, 400, 16px
  - Color: #404040
  - Text: "Need high-resolution photos, speaker bio, or topic summaries? Download the full media kit."
  - Spacing: 20px below

- CTA Button:
  - Text: "Download Media Kit" (links to /about#press-kit or PDF download)
  - Style: Gradient
  - Icon: Download arrow

---

## Page 8: Links Page (/links)

**Purpose:** Mobile-optimized alternative to Linktree. All traffic stays on watsonsaintsulne.com domain.

### Full Page Structure
**Background:** Dark mode (#181818)
**Padding:** 30px horizontal, 60px vertical
**Max-width:** 400px (mobile-first)

---

### Section 8.1: Header
**Alignment:** Centered
**Spacing:** Bottom 40px

- WS Monogram: 60x60px
- Spacing: 16px below

- Name:
  - Font: Playfair Display, 700, 32px
  - Color: Parchment
  - Text: "Watson Saintsulne"
  - Spacing: 8px below

- Tagline:
  - Font: Cormorant Garamond, italic, 400, 18px
  - Color: Gold
  - Text: "Division Dilutes. Clarity Compounds."
  - Spacing: 32px below

---

### Section 8.2: Link Buttons (Vertical Stack)
**Spacing:** 16px gap between buttons

**Button Structure (repeat for each link):**
- Width: 100%
- Padding: 16px
- Font: Source Sans 3, 600, 16px
- Text-align: Center
- Border-radius: 2px
- Hover: Scale(1.02), shadow

**Link 1: Division Diagnostic**
- Style: Gradient (Ember to Gold)
- Text: "Take the Division Diagnostic"
- Link to: [PLACEHOLDER — external URL or /diagnostic]
- Color: Parchment text

**Link 2: Subscribe to Undivided**
- Style: Outline (2px Gold border)
- Background: Transparent
- Text: "Subscribe to Undivided"
- Link to: /undivided
- Color: Gold text, Parchment on hover

**Link 3: YouTube**
- Style: Outline (2px Gold)
- Text: "Watch on YouTube"
- Link to: [PLACEHOLDER — YouTube channel URL]
- Icon: YouTube play icon (left of text, 20px)

**Link 4: Latest Blog Post**
- Style: Outline
- Text: "Latest Blog Post"
- Link to: /blog or /blog/[most-recent-slug]
- Icon: Article icon

**Link 5: Book a Call**
- Style: Gradient
- Text: "Book a Discovery Call"
- Link to: [PLACEHOLDER — Cal.com or Calendly]
- Icon: Calendar icon

**Link 6: Instagram**
- Style: Outline
- Text: "Instagram @philadoppio"
- Link to: [PLACEHOLDER — Instagram profile]
- Icon: Instagram icon

**Link 7: X / Twitter**
- Style: Outline
- Text: "Follow on X"
- Link to: [PLACEHOLDER — X/Twitter profile]
- Icon: X icon

**Link 8: LinkedIn**
- Style: Outline
- Text: "LinkedIn"
- Link to: [PLACEHOLDER — LinkedIn profile]
- Icon: LinkedIn icon

---

### Section 8.3: Footer
**Alignment:** Centered
**Spacing:** Top 40px, bottom 20px

- Divider: 1px line, #404040
- Spacing: 20px below

- Copyright text:
  - Font: JetBrains Mono, 300, 10px
  - Color: #808080
  - Text: "© 2026 Watson Saintsulne"
  - Spacing: 8px below

- Tagline:
  - Font: Cormorant Garamond, italic, 300, 12px
  - Color: Gold
  - Text: "Built by one. Backed by systems."

---

## Technical Notes for Developers

### Responsive Design Breakpoints
- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px+

### Mobile-Specific Changes
- Navigation: Hamburger menu on mobile, horizontal on tablet+
- Hero: Reduce padding, stack columns vertically
- Cards: 1 column on mobile, 2 on tablet, 3+ on desktop
- Typography: Reduce sizes 10-15% on mobile
- Links page: Always 100% width within padding

### Performance Requirements
- All images must be optimized (WebP with fallback)
- Lazy-load below-the-fold content
- Fonts: Google Fonts with local fallbacks
- Code splitting: Load JS only for interactive sections
- Lighthouse target: 90+ on all metrics

### Accessibility Standards
- WCAG 2.1 AA compliance
- Alt text on all images
- Proper heading hierarchy (no skipped levels)
- Color contrast: 7:1 on text over backgrounds
- Form labels: Associated with inputs via <label> tags
- Skip link to main content

### SEO Metadata Template
- Title: "[Page Title] | Watson Saintsulne"
- Description: [PLACEHOLDER — unique description for each page, 150-160 characters]
- OG image: 1200x630px gradient card with brand colors
- Canonical URL on all pages

### Form Integrations
- Newsletter forms: Beehiiv embed
- Discovery call: Cal.com embed
- Contact form: [PLACEHOLDER — email service integration]

### Analytics & Tracking
- Google Analytics 4 (property ID: [PLACEHOLDER])
- Event tracking on all CTAs
- Scroll depth tracking on blog posts
- Link click tracking for external links

---

## Content Checklist

Before marking sections as complete, Watson should provide:

- [ ] Headshots and lifestyle photos (high-res, 300dpi minimum)
- [ ] Professional timeline events and dates
- [ ] Press kit bios (50, 100, 250 words)
- [ ] 2-3 blog post examples with full content
- [ ] AI tools/models list with descriptions
- [ ] Hardware/software/apps inventory
- [ ] Speaking topics with detailed descriptions
- [ ] Speaking inquiry contact method
- [ ] YouTube channel URL
- [ ] Beehiiv embed code for newsletter
- [ ] Cal.com embed code for discovery calls
- [ ] Social media profile URLs
- [ ] Exact color codes for Sage, Slate, Ember-light accents
- [ ] Featured blog images (if applicable)
- [ ] Video thumbnail/play button design

---

**Document Version:** 1.0
**Last Updated:** 2026-04-05
**Status:** Ready for Development
**Next Step:** Assign frontend build per section to Claude Code with this spec as source of truth.
