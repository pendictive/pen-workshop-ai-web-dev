# Prompt Examples: Vague vs Detailed

This document shows side-by-side comparisons of vague and detailed prompts,
demonstrating why specificity matters when working with Claude Code.

---

## The Pattern

Every effective prompt for web development should include:
1. **What** to build (component name, structure)
2. **Where** it goes (which file, which section)
3. **How** it's structured (HTML elements, class names)
4. **Style rules** (tokens to use, responsive behavior)
5. **Verification** (screenshot, test, or review step)

---

## Example 1: Navigation

### Vague Prompt
```
Build a navigation bar for my site
```

**What you get:** Generic nav, random styling, inconsistent with rest of the project, probably not responsive, no theme support.

### Detailed Prompt
```
Build the Navigation component in both index.html and components.css.

HTML structure:
- <header> with class "nav"
- Contains a .nav__container (use the .container utility for max-width)
- Left: .nav__logo with the text "FlowSync" as a styled <a>
- Center: .nav__links as a <nav> with <ul> containing links: Features, Pricing, Testimonials
- Right: .nav__actions containing a theme toggle button (moon/sun icon) and a "Get Started" button

CSS requirements:
- Use BEM naming throughout
- Sticky positioning at the top
- Backdrop blur effect on scroll (background with alpha)
- All spacing from design tokens
- Responsive: hide nav links on mobile (below 768px), show logo + actions only
- Theme toggle button: .nav__theme-toggle with aria-label="Toggle theme"

Take a Playwright screenshot when done.
```

**What you get:** Exactly what you asked for. Consistent with the design system. Accessible. Responsive. Verified.

---

## Example 2: Feature Cards

### Vague Prompt
```
Add some feature cards to the page
```

### Detailed Prompt
```
Build the Features section in index.html and components.css.

HTML structure:
- <section> with class "features" and id="features"
- Section heading centered: <h2> "Everything you need to ship faster"
- Subtitle <p>: "Powerful features that adapt to how your team works"
- .features__grid: A grid of 6 feature cards
- Each .feature-card contains:
  - .feature-card__icon: A 48px colored circle with an emoji
  - .feature-card__title: Feature name as <h3>
  - .feature-card__description: One-sentence description

Feature content:
1. ⚡ "Real-time Sync" -- "Changes propagate instantly across all connected tools and team members."
2. 🔒 "Enterprise Security" -- "SOC 2 certified with end-to-end encryption and SSO support."
3. 📊 "Smart Analytics" -- "Track team velocity, bottlenecks, and delivery predictions."
4. 🔌 "200+ Integrations" -- "Connect with GitHub, Slack, Jira, Figma, and every tool you love."
5. 🤖 "AI Automation" -- "Automate repetitive tasks with intelligent workflow triggers."
6. 🌍 "Global CDN" -- "Lightning-fast performance with edge nodes on every continent."

CSS requirements:
- 3 columns on desktop (1024px+), 2 on tablet (640px+), 1 on mobile
- Cards: border --border-color, radius --radius-lg, padding --space-8
- Hover: translateY(-2px) + shadow-lg transition
- All values from design tokens only
```

---

## Example 3: Pricing Section

### Vague Prompt
```
Create a pricing section with 3 tiers
```

### Detailed Prompt
```
Build the Pricing section in index.html and components.css.

Three cards -- Starter ($0), Pro ($29, popular), Enterprise ($99).

Each .pricing-card:
- BEM naming: .pricing-card__header, __price, __features, __cta
- __price: large amount (--text-5xl, --font-bold) + "/month" suffix
- __features: <ul> with checkmark prefix (✓ in --color-success)
- __cta: full-width .btn (outline for Starter/Enterprise, primary for Pro)

The Pro card gets:
- .pricing-card--popular modifier
- "Most Popular" badge absolutely positioned at top-center
- Primary border, scale(1.05) on desktop, shadow-xl

Starter features: Up to 5 projects, Basic integrations, Community support, 1GB storage
Pro features: Unlimited projects, All integrations, Priority support, 100GB, AI automation, Analytics
Enterprise: Everything in Pro, SSO & SAML, Dedicated manager, Custom SLA, Unlimited storage, API access

Responsive: 3 columns on 768px+, stack on mobile.
```

---

## Example 4: Dark Mode

### Vague Prompt
```
Add dark mode to the site
```

### Detailed Prompt
```
Create theme.js that:
1. Checks localStorage for 'theme-preference' on load
2. Falls back to prefers-color-scheme system preference
3. Sets data-theme attribute on <html> ("light" or "dark")
4. Saves choice to localStorage
5. Updates .nav__theme-toggle button icon (☀️ dark / 🌙 light)
6. Updates aria-label on the toggle button
7. Wrapped in an IIFE, no global variables
8. Listens for system preference changes

Dark theme tokens should already exist in tokens.css under [data-theme="dark"].
Ensure all semantic aliases (--bg-primary, --text-primary, --border-color) are overridden.
Add transition on body: background 0.3s ease, color 0.3s ease for smooth switch.
```

---

## Example 5: Full Page Build

### Vague Prompt (The Worst)
```
Build me a landing page for a SaaS product
```

### Detailed Prompt (Template)
```
Build a landing page for [ProductName] following the project's CLAUDE.md guidelines.

Sections in order:
1. Navigation -- sticky, with logo, links (Features, Pricing, Testimonials), theme toggle, CTA
2. Hero -- headline, subtitle (max 40ch), two CTAs, stat row
3. Features -- 3x2 grid of icon cards, centered heading
4. Testimonials -- 3 quote cards with avatar, name, role
5. Pricing -- 3 tiers (free/pro/enterprise), pro highlighted
6. CTA Banner -- gradient background, inverse CTA button
7. Footer -- 4 columns (brand, product, company, legal), bottom bar

Requirements:
- All styles use design tokens from tokens.css
- BEM naming in components.css
- Semantic HTML throughout
- Skip-to-content link for accessibility
- Light and dark theme support
- Mobile-first responsive (breakpoints: 640, 768, 1024, 1280)

After building each section, take a Playwright screenshot to verify.
```

---

## Prompt Templates You Can Reuse

### New Component Template
```
Build the [ComponentName] component in index.html and components.css.

HTML structure:
- [Describe the HTML element hierarchy with class names]
- [List child elements and their content]

CSS requirements:
- BEM naming: .[component]__[element]--[modifier]
- [Specific responsive behavior]
- [Hover/focus/active states]
- All values from design tokens
- [Any special effects: shadows, transitions, gradients]

Take a Playwright screenshot when done.
```

### Bug Fix Template
```
There's an issue with [ComponentName]:
- Expected: [What should happen]
- Actual: [What actually happens]
- Viewport: [If responsive issue, specify width]
- Theme: [If theme-specific, specify light/dark]

Take a screenshot to confirm the bug, fix it, then screenshot again to verify.
```

### Review Template
```
Review [filename] for:
1. Consistency with CLAUDE.md guidelines
2. Hardcoded values that should be tokens
3. BEM naming violations
4. Accessibility issues
5. Responsive design gaps

List issues and fix them.
```

---

## Key Principles

1. **Be explicit about file names** -- "in components.css" not "in the styles"
2. **Name your classes** -- BEM names in the prompt ensure consistency
3. **Specify token references** -- "use --space-8" not "add padding"
4. **Include content** -- real text, not "lorem ipsum"
5. **Request verification** -- "take a Playwright screenshot when done"
6. **One component per prompt** -- keep prompts focused and reviewable
7. **Reference the guidelines** -- "following the CLAUDE.md rules" as a reminder
