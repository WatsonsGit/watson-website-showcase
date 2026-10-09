# Component Inventory — Watson Saintsulne Personal Brand Website

**Version:** 1.0
**Date:** 2026-04-05
**System:** React/Next.js + Tailwind CSS
**Design Language:** Life Performance Mastery (LPM)

---

## Brand Token Reference

### Color System
```
Primary: Ember #AD5038 | Ember Light #C4694F | Ember Deep #8B3A25
Accent: Gold #C4A574 | Gold Light #D4B88A | Gold Dark #A88C5E
Secondary: Sage #5C7A6B | Slate #4A5D6B
Neutral: Charcoal #2A2A2A | Dark BG #181818 | Dark Surface #1F1F1F
         Dark Elevated #262626 | Dark Border #333333
Background: Cream #FAF9F6 | Warm White #F5F2ED | Parchment #EEE9E0
```

### Gradients
- **Warm Gradient:** `linear-gradient(135deg, #AD5038, #C4A574)`

### Typography
- **Display:** Playfair Display (400, 500, 600, 700 weights + italics)
- **Tagline:** Cormorant Garamond italic (300, 400, 500, 600 weights)
- **Body/UI:** Source Sans 3 (300, 400, 500, 600, 700 weights)
- **Technical:** JetBrains Mono (300, 400, 500 weights)
- **Reading:** Crimson Pro (300, 400, 500, 600 weights + italics)

---

## Components

### 1. GradientBar

**Purpose:** Horizontal accent line using warm gradient for section dividers and visual emphasis.

**Props:**
```tsx
interface GradientBarProps {
  width?: string;           // default: "100%"
  height?: number;          // default: 2 (px)
  className?: string;       // additional Tailwind classes
}
```

**Visual Specification:**
- Background: `linear-gradient(135deg, #AD5038, #C4A574)`
- Border radius: `1px`
- Box shadow: `none`
- Margin: controlled by parent

**Implementation Example:**
```tsx
<div
  style={{
    width: '100%',
    height: '2px',
    background: 'linear-gradient(135deg, #AD5038, #C4A574)',
    borderRadius: '1px'
  }}
/>
```

**Usage:**
- Between major sections
- Under headings as accent
- Page dividers
- Column separators

---

### 2. CornerAccent

**Purpose:** L-shaped bracket decoration, absolutely positioned for visual refinement at corners.

**Props:**
```tsx
interface CornerAccentProps {
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  size?: number;            // default: 24 (px)
  dark?: boolean;           // default: false
}
```

**Visual Specification:**
- Border: `1.5px solid #AD5038`
- Size: width and height of each arm are equal (default 24px)
- Opacity: `0.2` on light backgrounds, `0.14` on dark
- Positioning:
  - `top-left`: top-left corner, borders top + left
  - `top-right`: top-right corner, borders top + right
  - `bottom-left`: bottom-left corner, borders bottom + left
  - `bottom-right`: bottom-right corner, borders bottom + right
- Position: `absolute`

**Implementation Pattern:**
```tsx
// top-left example
<div
  style={{
    position: 'absolute',
    top: '0',
    left: '0',
    width: '24px',
    height: '24px',
    borderTop: '1.5px solid #AD5038',
    borderLeft: '1.5px solid #AD5038',
    opacity: '0.2'
  }}
/>
```

**Usage:**
- Card corners
- Section boundaries
- Visual frame for featured content
- Image overlays

---

### 3. CategoryPill

**Purpose:** Inline badge indicating content category with color-coded system.

**Props:**
```tsx
interface CategoryPillProps {
  label: string;
  category?: 'faith-growth' | 'ai-systems' | 'take-action' | 'philosophy' | 'build-in-public' | 'default';
}
```

**Visual Specification:**
- Shape: pill (rounded rectangle)
- Border radius: `14px`
- Font family: Source Sans 3
- Font weight: `600`
- Font size: `10px`
- Letter spacing: `1px`
- Text transform: `uppercase`
- Padding: `6px 12px`

**Color Mapping:**
| Category | Background | Border | Text |
|----------|-----------|--------|------|
| faith-growth | #5C7A6B at 8% | #5C7A6B at 15% | #5C7A6B |
| ai-systems | #4A5D6B at 8% | #4A5D6B at 15% | #4A5D6B |
| take-action | #AD5038 at 8% | #AD5038 at 15% | #AD5038 |
| philosophy | #A88C5E at 8% | #A88C5E at 15% | #A88C5E |
| build-in-public | #AD5038 at 8% | #AD5038 at 15% | #AD5038 |
| default | #AD5038 at 8% | #AD5038 at 15% | #AD5038 |

**Implementation Pattern:**
```tsx
const categoryColors = {
  'faith-growth': { bg: '#5C7A6B', border: '#5C7A6B', text: '#5C7A6B' },
  'ai-systems': { bg: '#4A5D6B', border: '#4A5D6B', text: '#4A5D6B' },
  'take-action': { bg: '#AD5038', border: '#AD5038', text: '#AD5038' },
  'philosophy': { bg: '#A88C5E', border: '#A88C5E', text: '#A88C5E' },
  'build-in-public': { bg: '#AD5038', border: '#AD5038', text: '#AD5038' },
  'default': { bg: '#AD5038', border: '#AD5038', text: '#AD5038' }
};

// Apply with opacity utilities
backgroundColor: `${color.bg}14` // 8% opacity
borderColor: `${color.border}26` // 15% opacity
```

**Usage:**
- Blog post tags
- Content classification
- YouTube video topics
- LinkedIn post categories

---

### 4. CTAButton

**Purpose:** Primary call-to-action button with multiple visual variants.

**Props:**
```tsx
interface CTAButtonProps {
  variant: 'ember' | 'gradient' | 'outline' | 'outlineLight' | 'dark';
  children: React.ReactNode;
  className?: string;
  href?: string;            // renders as <a> if provided
  onClick?: () => void;     // renders as <button> if provided
}
```

**Base Specification:**
- Font family: Source Sans 3
- Font weight: `600`
- Font size: `12px`
- Letter spacing: `1.2px`
- Text transform: `uppercase`
- Padding: `14px 32px`
- Border radius: `6px`
- Border: `none` (except outline variants)
- Transition: `all 0.3s ease`
- Hover state: `transform: scale(1.02)`

**Variant Styles:**

#### ember
- Background: `#AD5038`
- Text color: `#FFFFFF`
- Box shadow: `0 4px 12px rgba(173, 80, 56, 0.3)`
- Hover shadow: `0 6px 16px rgba(173, 80, 56, 0.4)`

#### gradient
- Background: `linear-gradient(135deg, #AD5038, #C4A574)`
- Text color: `#FFFFFF`
- Box shadow: `0 4px 12px rgba(173, 80, 56, 0.3)`
- Hover shadow: `0 6px 16px rgba(173, 80, 56, 0.4)`

#### outline
- Background: `transparent`
- Text color: `#AD5038`
- Border: `1.5px solid #AD5038`
- Box shadow: `none`

#### outlineLight
- Background: `transparent`
- Text color: `#EEE9E0`
- Border: `1.5px solid #C4694F`
- Box shadow: `none`
- (Used on dark backgrounds)

#### dark
- Background: `#2A2A2A`
- Text color: `#FFFFFF`
- Box shadow: `0 4px 12px rgba(0, 0, 0, 0.2)`
- Hover shadow: `0 6px 16px rgba(0, 0, 0, 0.3)`

**Implementation Pattern:**
```tsx
// Render as <a> if href, <button> otherwise
const Component = href ? 'a' : 'button';

return (
  <Component
    href={href}
    style={{
      // base styles
      fontFamily: 'Source Sans 3',
      fontWeight: '600',
      fontSize: '12px',
      letterSpacing: '1.2px',
      textTransform: 'uppercase',
      padding: '14px 32px',
      borderRadius: '6px',
      // variant-specific styles
      background: variantStyle.background,
      color: variantStyle.color,
      border: variantStyle.border,
      boxShadow: variantStyle.boxShadow,
      // hover
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'scale(1.02)';
      e.currentTarget.style.boxShadow = variantStyle.hoverShadow;
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'scale(1)';
      e.currentTarget.style.boxShadow = variantStyle.boxShadow;
    }}
  >
    {children}
  </Component>
);
```

**Usage:**
- "Take the Diagnostic" navigation CTA
- Lead magnet downloads
- Video call CTAs
- Newsletter signup
- Ecosystem links

---

### 5. SectionTag

**Purpose:** Labeled accent bar used at the beginning of major sections.

**Props:**
```tsx
interface SectionTagProps {
  children: string;
  light?: boolean;          // default: false (set true for dark backgrounds)
}
```

**Visual Specification:**
- Layout: flex row, gap `10px`, align-items center
- Accent bar:
  - Width: `3px`
  - Height: `22px`
  - Background: `linear-gradient(135deg, #AD5038, #C4A574)`
  - Border radius: `1px`
- Text:
  - Font family: Source Sans 3
  - Font weight: `600`
  - Font size: `10px`
  - Letter spacing: `2px`
  - Text transform: `uppercase`
  - Color: `#AD5038` (light), `#C4694F` (dark/light: true)
- Margin bottom: `12px`

**Implementation Example:**
```tsx
<div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
  <div
    style={{
      width: '3px',
      height: '22px',
      background: 'linear-gradient(135deg, #AD5038, #C4A574)',
      borderRadius: '1px'
    }}
  />
  <span
    style={{
      fontFamily: 'Source Sans 3',
      fontWeight: '600',
      fontSize: '10px',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      color: light ? '#C4694F' : '#AD5038'
    }}
  >
    {children}
  </span>
</div>
```

**Usage:**
- "Featured" section headers
- "Latest articles" section intro
- "Services" section markers
- Major content dividers

---

### 6. Monogram (WS)

**Purpose:** Watson Saintsulne signature mark, used in header and brand contexts.

**Props:**
```tsx
interface MonogramProps {
  size?: number;            // default: 28 (px)
  dark?: boolean;           // default: false (set true for dark backgrounds)
}
```

**Visual Specification:**
- Layout: flex column, align-items center, justify-content center
- Letter one: "W"
  - Font family: Playfair Display
  - Font weight: `700`
  - Font size: `{size}px`
  - Color: `#2A2A2A` (light), `#EEE9E0` (dark)
  - Line height: `1`
- Letter two: "S"
  - Font family: Playfair Display
  - Font weight: `700`
  - Font size: `{size}px`
  - Color: `#AD5038` (always ember, regardless of background)
  - Line height: `1`
- Underline:
  - Width: `{size * 0.85}px`
  - Height: `1.5px`
  - Background: `linear-gradient(135deg, #AD5038, #C4A574)`
  - Border radius: `1px`
  - Margin top: `2px`
  - Centered under letters

**Implementation Pattern:**
```tsx
<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
  <span
    style={{
      fontFamily: 'Playfair Display',
      fontWeight: '700',
      fontSize: `${size}px`,
      color: dark ? '#EEE9E0' : '#2A2A2A',
      lineHeight: '1'
    }}
  >
    W
  </span>
  <span
    style={{
      fontFamily: 'Playfair Display',
      fontWeight: '700',
      fontSize: `${size}px`,
      color: '#AD5038',
      lineHeight: '1'
    }}
  >
    S
  </span>
  <div
    style={{
      width: `${size * 0.85}px`,
      height: '1.5px',
      background: 'linear-gradient(135deg, #AD5038, #C4A574)',
      borderRadius: '1px',
      marginTop: '2px'
    }}
  />
</div>
```

**Usage:**
- Navigation header (size 18)
- Page footer logo area (size 24)
- Brand identity mark
- Email signatures

---

### 7. CrosshatchBackground

**Purpose:** Wrapper component that applies subtle diamond crosshatch pattern to background.

**Props:**
```tsx
interface CrosshatchBackgroundProps {
  children: React.ReactNode;
  className?: string;
}
```

**Visual Specification:**
- Pattern: overlapping diagonal linear gradients at 45deg and -45deg
- First gradient (45deg):
  - Color: `rgba(173, 80, 56, 0.025)` (ember at 2.5% opacity)
  - Background size: `36px 36px`
- Second gradient (-45deg):
  - Color: `rgba(196, 165, 116, 0.02)` (gold at 2% opacity)
  - Background size: `36px 36px`
- Combined opacity creates subtle diamond pattern

**Implementation Example:**
```tsx
<div
  style={{
    backgroundImage: `
      repeating-linear-gradient(
        45deg,
        rgba(173, 80, 56, 0.025),
        rgba(173, 80, 56, 0.025) 1px,
        transparent 1px,
        transparent 36px
      ),
      repeating-linear-gradient(
        -45deg,
        rgba(196, 165, 116, 0.02),
        rgba(196, 165, 116, 0.02) 1px,
        transparent 1px,
        transparent 36px
      )`,
    backgroundSize: '36px 36px',
  }}
>
  {children}
</div>
```

**Usage:**
- Hero section backgrounds
- Card backgrounds
- Featured content wrappers
- Newsletter signup sections
- Testimonial areas

---

### 8. QuoteBlock

**Purpose:** Styled blockquote with 4 brand-approved visual variants.

**Props:**
```tsx
interface QuoteBlockProps {
  children: string | React.ReactNode;  // quote text
  attribution?: string;                // optional author/source
  variant?: 'A' | 'B' | 'C' | 'D';   // default: 'A'
}
```

**Variant A — Left-Bar on Cream (default, light sections)**
- Background: `#FAF9F6` (cream)
- Border radius: `8px`
- Left border: `3px solid #AD5038` (ember)
- Padding: `20px 24px`
- Quote text: Playfair Display 500, 18-22px, `#2A2A2A` (charcoal), italic, line-height 1.6
- Attribution: Source Sans 3 600, 10px, uppercase, 2px letter-spacing, `#AD5038` (ember)

**Variant B — Left-Bar on Dark (dark sections)**
- Background: `#181818` (dark-bg)
- Left border: `3px solid #AD5038` (ember)
- Quote text: Playfair Display 500, 18-22px, `#EEE9E0` (parchment)
- Attribution: Source Sans 3 600, 10px, uppercase, 2px letter-spacing, `#C4694F` (ember-light)

**Variant C — Top Gradient Bar (featured quotes)**
- Background: `#181818` (dark-bg), `1px solid #333333` (dark-border)
- Top bar: `3px` height, `linear-gradient(135deg, #AD5038, #C4A574)` (warm gradient)
- Quote text: Playfair Display 500, 18-22px, `#EEE9E0` (parchment)
- Attribution: Source Sans 3 600, 10px, uppercase, gradient text (ember-to-gold via `background-clip: text`)

**Variant D — Ember Glow (premium / feature content)**
- Background: `#1F1F1F` (dark-surface), `1px solid rgba(173,80,56,0.14)` (ember border at 14%)
- Radial glow: `radial-gradient(ellipse at top right, rgba(173,80,56,0.08), transparent 70%)`
- Quote text: Playfair Display 500, 18-22px, `#EEE9E0` (parchment)
- Attribution: Source Sans 3 600, 10px, uppercase, `#C4694F` (ember-light)

**Implementation Example:**
```tsx
<div
  style={{
    background: '#F5F2ED',
    borderRadius: '8px',
    borderLeft: '4px solid',
    borderImage: 'linear-gradient(180deg, #AD5038, #C4A574) 1',
    padding: '20px 24px'
  }}
>
  <p
    style={{
      fontFamily: 'Playfair Display',
      fontWeight: '500',
      fontSize: '16px',
      color: '#2A2A2A',
      fontStyle: 'italic',
      lineHeight: '1.6',
      margin: '0'
    }}
  >
    {children}
  </p>
  {attribution && (
    <p
      style={{
        fontFamily: 'Source Sans 3',
        fontWeight: '600',
        fontSize: '10px',
        color: '#AD5038',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        marginTop: '12px',
        margin: '12px 0 0 0'
      }}
    >
      — {attribution}
    </p>
  )}
</div>
```

**Usage:**
- Testimonials
- Key principle callouts
- Featured quotes from Watson
- Case study highlights

---

### 9. StatCard

**Purpose:** Display metric with value and label, used in dashboards and overview sections.

**Props:**
```tsx
interface StatCardProps {
  value: string;
  label: string;
}
```

**Visual Specification:**
- Value:
  - Font family: Source Sans 3
  - Font weight: `700`
  - Font size: `28px`
  - Background: `linear-gradient(135deg, #AD5038, #C4A574)`
  - `-webkit-background-clip: text`
  - `-webkit-text-fill-color: transparent`
  - `background-clip: text`
  - Line height: `1.2`
- Label:
  - Font family: JetBrains Mono
  - Font weight: `400`
  - Font size: `9px`
  - Color: `#999999` (light), `#666666` (dark)
  - Text transform: `uppercase`
  - Letter spacing: `1.5px`
  - Margin top: `8px`
- Text align: `center`

**Implementation Pattern:**
```tsx
<div style={{ textAlign: 'center' }}>
  <div
    style={{
      fontFamily: 'Source Sans 3',
      fontWeight: '700',
      fontSize: '28px',
      background: 'linear-gradient(135deg, #AD5038, #C4A574)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      lineHeight: '1.2'
    }}
  >
    {value}
  </div>
  <div
    style={{
      fontFamily: 'JetBrains Mono',
      fontWeight: '400',
      fontSize: '9px',
      color: '#999999',
      textTransform: 'uppercase',
      letterSpacing: '1.5px',
      marginTop: '8px'
    }}
  >
    {label}
  </div>
</div>
```

**Usage:**
- YouTube subscriber count
- Content pieces published
- Newsletter subscribers
- Years in business
- Ecosystem metrics

---

### 10. SocialLinks

**Purpose:** Inline social media links with consistent styling across platforms.

**Props:**
```tsx
interface SocialLinksProps {
  variant?: 'horizontal' | 'vertical';  // default: 'horizontal'
  dark?: boolean;                       // default: false
}
```

**Visual Specification:**
- Layout: flex row (horizontal) or flex column (vertical)
- Gap: `16px` (horizontal), `12px` (vertical)
- Platforms: YouTube, LinkedIn, X (Twitter), Instagram
- Link text:
  - Font family: Source Sans 3
  - Font weight: `500`
  - Font size: `11px`
  - Color: `#AD5038` (light), `#C4694F` (dark)
  - Text decoration: `none`
  - Transition: `color 0.3s ease`
- Hover state:
  - Color: `#C4A574` (gold)

**Implementation Pattern:**
```tsx
const platforms = [
  { name: 'YouTube', url: 'https://youtube.com/@imwatson_os' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/watson-saintsulne' },
  { name: 'X', url: 'https://x.com/imwatson_os' },
  { name: 'Instagram', url: 'https://instagram.com/imwatson_os' }
];

<div style={{ display: 'flex', flexDirection: variant === 'vertical' ? 'column' : 'row', gap: variant === 'vertical' ? '12px' : '16px' }}>
  {platforms.map((platform) => (
    <a
      key={platform.name}
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        fontFamily: 'Source Sans 3',
        fontWeight: '500',
        fontSize: '11px',
        color: dark ? '#C4694F' : '#AD5038',
        textDecoration: 'none',
        transition: 'color 0.3s ease'
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = '#C4A574')}
      onMouseLeave={(e) => (e.currentTarget.style.color = dark ? '#C4694F' : '#AD5038')}
    >
      {platform.name}
    </a>
  ))}
</div>
```

**Usage:**
- Footer social section
- About page sidebar
- Contact information section
- Email signature footers

---

### 11. Nav

**Purpose:** Fixed navigation header with scroll-triggered background and responsive mobile menu.

**Props:**
```tsx
interface NavProps {
  className?: string;
}
```

**Visual Specification:**

#### Base State (no scroll)
- Position: `fixed`
- Top: `0`
- Width: `100%`
- Height: `64px`
- Background: `transparent`
- Z-index: `1000`
- Display: flex row, align-items center, justify-content space-between
- Padding: `0 32px`

#### Scroll State (triggered after scroll)
- Background: `rgba(30, 30, 30, 0.95)`
- Backdrop filter: `blur(10px)`
- Border bottom: `1px solid rgba(51, 51, 51, 0.3)`
- Box shadow: `0 4px 12px rgba(0, 0, 0, 0.15)`
- Transition: `all 0.3s ease`

#### Left Section: Monogram
- Component: `<Monogram size={18} dark={true} />`
- Hover: opacity 0.8

#### Center Section: Nav Links
- Display: flex row, gap `32px` (desktop), hidden on mobile
- Link style:
  - Font family: Source Sans 3
  - Font weight: `500`
  - Font size: `12px`
  - Text transform: `uppercase`
  - Letter spacing: `0.8px`
  - Color: `#999999` (default), `#C4694F` (hover)
  - Transition: `color 0.3s ease`
  - Text decoration: `none`
- Links:
  - "About"
  - "Content"
  - "Ecosystem"
  - "Resources"

#### Right Section: CTA
- Component: `<CTAButton variant="ember" />`
- Text: "Take the Diagnostic"
- Padding: `8px 20px` (compact)
- Font size: `10px`

#### Mobile Menu (< 768px)
- Hamburger icon: `≡` (three horizontal lines)
  - Font size: `20px`
  - Color: `#C4694F`
  - Cursor: pointer
- On click: slide-out menu from right edge
- Menu background: `rgba(30, 30, 30, 0.98)`
- Menu items: stacked vertically, full width, 16px padding
- Animated transitions

**Implementation Pattern:**
```tsx
const [scrolled, setScrolled] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 10);
  };
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);

return (
  <nav
    style={{
      position: 'fixed',
      top: '0',
      width: '100%',
      height: '64px',
      background: scrolled ? 'rgba(30, 30, 30, 0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(51, 51, 51, 0.3)' : 'none',
      boxShadow: scrolled ? '0 4px 12px rgba(0, 0, 0, 0.15)' : 'none',
      zIndex: '1000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px',
      transition: 'all 0.3s ease'
    }}
  >
    {/* Left: Monogram */}
    {/* Center: Nav Links */}
    {/* Right: CTA Button */}
  </nav>
);
```

**Usage:**
- Global site header
- Present on all pages
- Persistent top-of-page positioning

---

### 12. Footer

**Purpose:** Site footer with link structure, copyright, and brand tagline.

**Props:**
```tsx
interface FooterProps {
  className?: string;
}
```

**Visual Specification:**
- Background: `#181818` (dark BG)
- Padding: `64px 32px 40px`
- Max width: `1280px`, centered

#### Top Section: Three-Column Links
- Layout: grid, 3 columns (desktop), 1 column (mobile)
- Gap: `48px` (desktop), `32px` (mobile)

**Column Headers:**
- Font family: Source Sans 3
- Font weight: `600`
- Font size: `10px`
- Text transform: `uppercase`
- Letter spacing: `2px`
- Color: `#C4694F` (ember light)
- Margin bottom: `16px`

**Column Headers:**
- "Learn"
- "Build"
- "Connect"

**Links (under each column):**
- Font family: Source Sans 3
- Font weight: `400`
- Font size: `13px`
- Color: `#777777`
- Margin bottom: `8px`
- Text decoration: `none`
- Hover: color `#C4A574` (gold), transition 0.3s

**Learn column links:**
- "YouTube Channel"
- "Blog"
- "Undivided Newsletter"
- "Resources"

**Build column links:**
- "AI Systems Course"
- "Founder OS"
- "Templates"
- "Ecosystem"

**Connect column links:**
- "LinkedIn"
- "X / Twitter"
- "Instagram"
- "Contact"

#### Divider
- Element: `<GradientBar />` with opacity 0.3
- Margin: `32px 0`

#### Bottom Section: Copyright + Tagline
- Layout: flex row, justify-content space-between, align-items center
- Mobile: stack vertically, margin between items

**Copyright text:**
- Font family: JetBrains Mono
- Font weight: `400`
- Font size: `9px`
- Color: `#555555`
- Text: "© 2026 Watson Saintsulne. All rights reserved."

**Tagline:**
- Font family: Cormorant Garamond italic
- Font weight: `400`
- Font size: `13px`
- Color: `#C4A574` (gold)
- Text: "Division Dilutes. Clarity Compounds."

**Implementation Pattern:**
```tsx
<footer style={{ background: '#181818', padding: '64px 32px 40px' }}>
  <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
    {/* Three-column link grid */}
    <GradientBar />
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span>{/* copyright */}</span>
      <span>{/* tagline */}</span>
    </div>
  </div>
</footer>
```

**Usage:**
- Global site footer
- Present on all pages
- Sticky or always-visible

---

### 13. BlogCard

**Purpose:** Clickable card for blog post listings with metadata and excerpt.

**Props:**
```tsx
interface BlogCardProps {
  title: string;
  excerpt: string;
  date: string;              // format: "YYYY-MM-DD"
  readTime: number;          // minutes
  category: 'faith-growth' | 'ai-systems' | 'take-action' | 'philosophy' | 'build-in-public' | 'default';
  slug: string;              // URL slug for link
  thumbnail?: string;        // optional image URL
}
```

**Visual Specification:**
- Container:
  - Background: `#FFFFFF` (white)
  - Border radius: `12px`
  - Border: `1px solid #EEE9E0` (parchment)
  - Padding: `0` (image area separate)
  - Transition: `all 0.3s ease`
  - Hover: `transform: translateY(-4px)`, `box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08)`
  - Cursor: `pointer`

#### Thumbnail Area (if present)
- Height: `180px` (16:9 aspect ratio on 320px width)
- Background: `#1F1F1F` (dark surface)
- Border radius: `12px 12px 0 0`
- Image: `object-fit: cover`, `width: 100%`, `height: 100%`
- Placeholder (no image): `#262626` background with subtle grid pattern

#### Content Area
- Padding: `20px`

**Category Pill:**
- Component: `<CategoryPill label={category} category={category} />`
- Margin bottom: `12px`

**Title:**
- Font family: Playfair Display
- Font weight: `600`
- Font size: `15-17px` (responsive)
- Color: `#2A2A2A` (charcoal)
- Line height: `1.4`
- Margin: `0 0 10px 0`

**Excerpt:**
- Font family: Source Sans 3
- Font weight: `400`
- Font size: `14px`
- Color: `#666666`
- Line height: `1.5`
- Margin: `0 0 14px 0`
- Overflow: `hidden`
- Display: `-webkit-box`
- `-webkit-line-clamp: 2`
- `-webkit-box-orient: vertical`

**Metadata Row (Date + Read Time):**
- Layout: flex row, gap `16px`
- Margin top: `14px`
- Border top: `1px solid #EEE9E0`
- Padding top: `14px`

**Date:**
- Font family: JetBrains Mono
- Font weight: `400`
- Font size: `9px`
- Color: `#999999`
- Format example: "05 Apr 2026"

**Read Time:**
- Font family: Source Sans 3
- Font weight: `400`
- Font size: `11px`
- Color: `#999999`
- Format: "{n} min read"

**Implementation Pattern:**
```tsx
<div
  as="a"
  href={`/blog/${slug}`}
  style={{
    background: '#FFFFFF',
    borderRadius: '12px',
    border: '1px solid #EEE9E0',
    padding: '0',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = 'translateY(-4px)';
    e.currentTarget.style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.08)';
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = 'none';
  }}
>
  {thumbnail && <img src={thumbnail} alt={title} />}
  <div style={{ padding: '20px' }}>
    {/* category, title, excerpt, metadata */}
  </div>
</div>
```

**Usage:**
- Blog listing pages
- Archive pages
- Category-specific pages
- Related articles sections

---

### 14. NewsletterEmbed

**Purpose:** Newsletter signup component in multiple layouts for different page contexts.

**Props:**
```tsx
interface NewsletterEmbedProps {
  variant?: 'full' | 'compact' | 'inline';  // default: 'compact'
}
```

**Visual Specification:**

#### full variant
- Full Undivided landing page layout
- Background: cream or warm white with crosshatch pattern
- Includes: newsletter description, benefits, signup form
- Beehiiv embed code integrated
- CTA text: "Subscribe to Undivided"
- See separate Undivided landing page spec for full details

#### compact variant
- Single-row signup form
- Layout: flex row, gap `8px`, align-items center
- Width: 100% (constrained by parent)
- Background: warm white with 1px parchment border, border-radius 8px

**Email Input:**
- Font family: Source Sans 3
- Font size: `13px`
- Padding: `12px 14px`
- Flex: 1
- Border: none
- Border radius: `6px 0 0 6px`
- Placeholder color: `#999999`
- Focus: outline none, box-shadow `0 0 0 2px rgba(173, 80, 56, 0.2)`

**Subscribe Button:**
- Component: `<CTAButton variant="ember" />`
- Padding: `12px 20px`
- Font size: `11px`
- Border radius: `0 6px 6px 0`
- Margin: `0`

#### inline variant
- Single line with link
- Text: "Subscribe to Undivided, our weekly newsletter" with link CTA
- Font family: Source Sans 3
- Font size: `13px`
- Link: `<CTAButton variant="outline" />`
- Link text: "Learn more"

**Implementation Notes:**
- Integrate with Beehiiv API for form submission
- Store subscriber data securely
- Send confirmation email from Beehiiv
- No direct email storage in frontend

**Usage:**
- Blog post sidebars
- Homepage hero section
- Content upgrade CTAs
- Footer section
- Inline article recommendations

---

### 15. ComingSoonBadge

**Purpose:** Visual indicator for features or content not yet released.

**Props:**
```tsx
interface ComingSoonBadgeProps {
  label?: string;  // default: "Coming Soon"
}
```

**Visual Specification:**
- Shape: pill (rounded rectangle)
- Border radius: `20px`
- Padding: `4px 10px`
- Font family: JetBrains Mono
- Font weight: `400`
- Font size: `8px`
- Text transform: `uppercase`
- Letter spacing: `0.8px`
- Color: `#AD5038` (ember)
- Opacity: `0.5`
- Border: `1px solid #AD5038` at `0.3` opacity
- Background: `transparent`
- Display: inline-block

**Implementation Example:**
```tsx
<span
  style={{
    borderRadius: '20px',
    padding: '4px 10px',
    fontFamily: 'JetBrains Mono',
    fontWeight: '400',
    fontSize: '8px',
    textTransform: 'uppercase',
    letterSpacing: '0.8px',
    color: '#AD5038',
    opacity: '0.5',
    border: '1px solid #AD5038',
    borderOpacity: '0.3',
    background: 'transparent',
    display: 'inline-block'
  }}
>
  {label}
</span>
```

**Usage:**
- Ecosystem product cards (unreleased items)
- YouTube playlist placeholders
- Feature announcements
- Waitlist callouts
- Unreleased course modules

---

### 16. FloatingDots

**Purpose:** Small animated dots for subtle motion on dark sections. Maximum 3 per section.

**Props:**
```tsx
interface FloatingDotsProps {
  count?: 1 | 2 | 3;  // default: 3
}
```

**Visual Specification:**
- Size: `4px` circle (`border-radius: 50%`)
- Position: `absolute`, scattered within parent (use fixed positions, not random)
- Animation: `pulse-warm 4s ease-in-out infinite` (oscillating opacity)
- Dot variants (cycle through these):
  - Ember: `#AD5038` at opacity `0.45`
  - Gold: `#C4A574` at opacity `0.2`
  - Slate: `#4A5D6B` at opacity `0.15`
- Stagger animation delay per dot (0s, 1.3s, 2.6s)

**Keyframe:**
```css
@keyframes pulse-warm {
  0%, 100% { opacity: var(--dot-opacity); }
  50% { opacity: calc(var(--dot-opacity) * 0.4); }
}
```

**Usage:**
- Hero sections (dark background only)
- Feature sections on dark backgrounds
- Never on light backgrounds
- Never more than 3 per section

---

### 17. D5MethodCards

**Purpose:** Visual representation of Watson's D5 Method framework (Discover, Discern, Delegate, Do, Demonstrate).

**Props:**
```tsx
interface D5MethodCardsProps {
  compact?: boolean;  // single-row vs stacked on mobile
}
```

**Visual Specification:**
- Layout: 5-column grid (stacks to 2+3 or single column on mobile)
- Container: `#181818` (dark-bg) background, `1px solid #333333` (dark-border), `12px` border-radius
- Per card:
  - Top accent bar: `2px` height, full width, color per step:
    - D1 (Discover): `#AD5038` (ember)
    - D2 (Discern): `#C4A574` (gold)
    - D3 (Delegate): `#5C7A6B` (sage)
    - D4 (Do): `#4A5D6B` (slate)
    - D5 (Demonstrate): `#C4694F` (ember-light)
  - Step number: Source Sans 3 700, `28px`, color matches top bar
  - Step name: Playfair Display 600, `14px`, `#EEE9E0` (parchment)
  - Description: Source Sans 3 400, `10px`, `#777`
  - Tech comment: JetBrains Mono 400, `8px`, `#444` (e.g., `// clarity`)
- Padding per card: `16px`
- Gap between cards: `1px` (border creates separation)

**Usage:**
- Homepage framework section
- About page methodology section
- Blog posts referencing the D5 Method

---

## Brand Consistency Rules

1. **Always use exact color tokens** — Never approximate hex values or use generic color names.
2. **Typography hierarchy matters** — Font families, weights, and sizes are specified for visual hierarchy. Do not deviate.
3. **Spacing is intentional** — All padding, margin, and gap values are specified. Respect them.
4. **Opacity is precise** — Gradient overlays and background colors use specific opacity values. Do not round.
5. **Dark mode support** — Components specify both light and dark variants. Use `dark` prop appropriately.
6. **Interaction states** — Hover, focus, and active states are documented. Implement all three for accessibility.
7. **Corner accents are optional refinements** — Use sparingly on featured content, not on every element.
8. **Gradient bar is versatile** — Use as dividers, accents, or borders. Always respect the 135deg angle and 1px radius.

---

## Next Steps

1. **Implement base components** in order: GradientBar → Monogram → CategoryPill → CTAButton
2. **Build structural components** next: SectionTag → Nav → Footer
3. **Create content components** for pages: BlogCard → QuoteBlock → StatCard
4. **Integrate features** last: NewsletterEmbed → ComingSoonBadge
5. **Test responsiveness** on mobile (< 768px), tablet (768px - 1024px), desktop (> 1024px)
6. **Audit for accessibility** — WCAG 2.1 AA compliance, keyboard navigation, color contrast

---

**Revision History**

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-04-05 | Initial component inventory created |

