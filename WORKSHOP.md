# Workshop: Building Websites with AI (Claude Code)

> From zero to a fully themed, component-driven website -- all built with AI.

---

## Table of Contents

- [Part 1: Installation & Setup](#part-1-installation--setup)
- [Part 2: Tools, Skills & MCP](#part-2-tools-skills--mcp)
- [Part 3: Project Guidelines (CLAUDE.md)](#part-3-project-guidelines-claudemd)
- [Part 4: The "Vague Prompt" Build](#part-4-the-vague-prompt-build)
- [Part 5: Design System Foundation](#part-5-design-system-foundation)
- [Part 6: Component-Driven Build](#part-6-component-driven-build)
- [Part 7: Theming & Polish](#part-7-theming--polish)
- [Part 8: Compare & Reflect](#part-8-compare--reflect)

---

## Part 1: Installation & Setup

**Duration: ~30 minutes**

### 1.1 What is Claude Code?

Claude Code is Anthropic's official CLI tool that puts an AI coding agent directly in your terminal. Unlike chat-based AI tools, Claude Code can:

- Read and write files on your machine
- Run terminal commands
- Search your codebase
- Execute multi-step tasks autonomously
- Use external tools via MCP (Model Context Protocol)

It lives in your terminal, understands your project context, and works alongside you like a pair programmer.

### 1.2 Install Claude Code

Open your terminal and run:

```bash
npm install -g @anthropic-ai/claude-code
```

Verify the installation:

```bash
claude --version
```

You should see a version number like `1.x.x`.

### 1.3 Authentication

Claude Code needs access to Claude. You have two options:

**Option A: Anthropic API Key**

```bash
export ANTHROPIC_API_KEY=sk-ant-your-key-here
```

To make it persistent, add it to your shell profile (`~/.zshrc` or `~/.bashrc`):

```bash
echo 'export ANTHROPIC_API_KEY=sk-ant-your-key-here' >> ~/.zshrc
source ~/.zshrc
```

**Option B: Claude Pro/Max Subscription**

If you have a Claude Pro or Max subscription, simply run `claude` and follow the OAuth login flow in your browser. No API key needed.

### 1.4 First Run

Create and enter your project directory:

```bash
mkdir ai-landing-page
cd ai-landing-page
```

Launch Claude Code:

```bash
claude
```

You should see Claude Code's interactive prompt. Try a simple command:

```
> What directory am I in? List the files here.
```

Claude will use its tools to read your filesystem and respond. You're up and running.

### 1.5 Understanding the Interface

Key things to know about the Claude Code interface:

- **Type naturally** -- just describe what you want in plain English
- **`/help`** -- shows available slash commands
- **`/clear`** -- clears the conversation context
- **`Ctrl+C`** -- cancels the current operation
- **`Escape`** -- exits Claude Code
- **Permission prompts** -- Claude asks before running commands or writing files. You can approve, deny, or allow for the session

> **Checkpoint:** You have Claude Code installed, authenticated, and running in a project directory. Try asking it to create a simple `index.html` with "Hello World" to confirm everything works, then delete it.

---

## Part 2: Tools, Skills & MCP

**Duration: ~45 minutes**

### 2.1 Built-in Tools

Claude Code comes with powerful built-in tools that it uses automatically:

| Tool | What It Does |
|------|-------------|
| **Read** | Reads files from your project |
| **Write** | Creates new files |
| **Edit** | Makes targeted edits to existing files |
| **Glob** | Finds files by pattern (e.g., `**/*.css`) |
| **Grep** | Searches file contents with regex |
| **Bash** | Runs terminal commands |
| **Agent** | Launches sub-agents for complex tasks |

You don't need to invoke these directly -- Claude picks the right tool based on your request. But understanding them helps you write better prompts.

**Try it:**

```
> Create an index.html file with a basic HTML5 boilerplate
```

Watch the tool calls -- you'll see Claude use the **Write** tool.

```
> Now add a paragraph that says "Workshop in progress"
```

This time Claude uses the **Edit** tool (targeted modification, not a full rewrite).

### 2.2 Slash Commands (Skills)

Slash commands are shortcuts for common tasks:

| Command | What It Does |
|---------|-------------|
| `/help` | Shows help and available commands |
| `/clear` | Clears conversation context |
| `/compact` | Compresses conversation to save context |
| `/commit` | Creates a git commit with a good message |
| `/review` | Reviews code changes |
| `/init` | Initializes a CLAUDE.md file |

**Try it:**

```
> /init
```

This generates a starter `CLAUDE.md` file for your project. We'll customize it in Part 3.

### 2.3 MCP (Model Context Protocol)

MCP lets Claude Code connect to external tools and services. Think of it as plugins for your AI assistant.

**What is MCP?**

MCP servers expose capabilities (tools, resources, prompts) that Claude Code can use. For example:
- **Playwright MCP** -- Claude can control a real browser, take screenshots, click elements
- **GitHub MCP** -- deeper GitHub integration
- **Database MCP** -- query databases directly
- **Custom MCPs** -- build your own

### 2.4 Setting Up Playwright MCP

Playwright MCP is incredibly useful for web development -- it lets Claude see your website in a real browser and verify its work visually.

**Step 1: Install the Playwright MCP**

In your Claude Code session:

```
> Add the Playwright MCP server to my project configuration
```

Or manually create/edit `.claude/settings.local.json`:

```json
{
  "permissions": {
    "allow": []
  },
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["@anthropic-ai/mcp-playwright@latest"]
    }
  }
}
```

**Step 2: Restart Claude Code**

Exit and restart Claude Code so it picks up the new MCP configuration:

```bash
claude
```

**Step 3: Verify Playwright is connected**

```
> What MCP tools do you have available?
```

You should see Playwright tools listed, such as:
- `browser_navigate` -- go to a URL
- `browser_screenshot` -- capture a screenshot
- `browser_click` -- click on elements
- `browser_type` -- type into inputs
- `browser_snapshot` -- get an accessibility snapshot

**Step 4: Test it**

Make sure your `index.html` exists, then:

```
> Open my index.html file in the browser using Playwright and take a screenshot.
> Tell me what you see.
```

Claude will launch a headless browser, navigate to your file, screenshot it, and describe what it sees. This is a game-changer for web development -- Claude can now visually verify its own work.

> **Checkpoint:** You understand Claude Code's tools, slash commands, and have Playwright MCP working. Claude can now browse and screenshot your website.

---

## Part 3: Project Guidelines (CLAUDE.md)

**Duration: ~30 minutes**

### 3.1 Why Guidelines Matter

This is the single most important part of the workshop. Without clear guidelines, Claude Code will:
- Use inconsistent naming conventions
- Mix different CSS methodologies
- Make arbitrary design choices each time
- Produce code that doesn't feel cohesive

With a well-written `CLAUDE.md`, Claude Code will:
- Follow your design system consistently
- Use the same patterns across all components
- Write code that looks like one person wrote it
- Make decisions aligned with your architecture

### 3.2 What is CLAUDE.md?

`CLAUDE.md` is a special file that Claude Code reads automatically when it starts. It's like an onboarding document for your AI pair programmer. Place it in your project root and Claude will follow its instructions for every task.

### 3.3 Write Your CLAUDE.md

Delete whatever `/init` generated. We're writing this from scratch. Create a `CLAUDE.md` with the following content:

```markdown
# AI Landing Page -- Project Guidelines

## Project Overview
A single-page landing page built with vanilla HTML, CSS, and JavaScript.
No frameworks, no build tools -- just clean, modern web standards.

## Tech Stack
- HTML5 (semantic elements only)
- CSS3 (custom properties, no preprocessors)
- Vanilla JavaScript (ES6+, no frameworks)
- No npm dependencies for the frontend

## Architecture

### File Structure
```
index.html          # Single HTML page
tokens.css          # Design tokens (custom properties)
reset.css           # CSS reset/normalize
components.css      # Component styles (BEM naming)
utilities.css       # Utility classes
main.css            # Page layout and composition
theme.js            # Theme toggle (light/dark)
```

### CSS Architecture
- **Design tokens** in `tokens.css` using CSS custom properties
- **BEM naming** for all component classes: `.block__element--modifier`
- **No IDs for styling** -- only classes
- **Mobile-first** responsive design using `min-width` media queries
- **Breakpoints**: `--bp-sm: 640px`, `--bp-md: 768px`, `--bp-lg: 1024px`, `--bp-xl: 1280px`

### Design Tokens
All visual values must come from tokens. Never use hardcoded colors, spacing, or font sizes.

#### Colors
Use HSL format for all colors:
- `--color-primary-{50-900}` -- blue scale (brand)
- `--color-neutral-{50-900}` -- gray scale (text, borders, backgrounds)
- `--color-accent-{50-900}` -- amber scale (highlights, CTAs)
- `--color-success`, `--color-error`, `--color-warning` -- semantic colors

#### Spacing
8px base unit system:
- `--space-1: 0.25rem` (4px)
- `--space-2: 0.5rem` (8px)
- `--space-3: 0.75rem` (12px)
- `--space-4: 1rem` (16px)
- `--space-6: 1.5rem` (24px)
- `--space-8: 2rem` (32px)
- `--space-12: 3rem` (48px)
- `--space-16: 4rem` (64px)
- `--space-24: 6rem` (96px)

#### Typography
- Font family: `'Inter', system-ui, sans-serif`
- Scale: `--text-xs` through `--text-6xl`
- Weights: `--font-normal: 400`, `--font-medium: 500`, `--font-semibold: 600`, `--font-bold: 700`
- Line heights: `--leading-tight: 1.25`, `--leading-normal: 1.5`, `--leading-relaxed: 1.75`

#### Borders & Radius
- `--radius-sm: 0.25rem`, `--radius-md: 0.5rem`, `--radius-lg: 1rem`, `--radius-xl: 1.5rem`, `--radius-full: 9999px`
- `--border-width: 1px`
- Border color: `--color-neutral-200` (light), `--color-neutral-700` (dark)

#### Shadows
- `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-xl` -- increasing elevation

### Components
Every component must:
1. Use BEM naming (`.card`, `.card__title`, `.card__body`, `.card--featured`)
2. Reference only design tokens for values
3. Be self-contained (no dependencies on parent context)
4. Support both light and dark themes via CSS custom properties
5. Be responsive without component-specific media queries where possible

### Theme System
- Light theme is default (tokens defined on `:root`)
- Dark theme applied via `[data-theme="dark"]` on `<html>`
- Theme toggle persists via `localStorage`
- All themed values use semantic token aliases:
  - `--bg-primary`, `--bg-secondary`, `--bg-tertiary`
  - `--text-primary`, `--text-secondary`, `--text-tertiary`
  - `--border-color`

### HTML Conventions
- Semantic elements: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- All images must have `alt` attributes
- All interactive elements must be keyboard accessible
- Use `<button>` for actions, `<a>` for navigation
- Load CSS in order: reset.css → tokens.css → components.css → utilities.css → main.css

### Accessibility
- WCAG 2.1 AA compliance minimum
- Color contrast ratio: 4.5:1 for normal text, 3:1 for large text
- Focus indicators on all interactive elements
- Skip-to-content link
- Proper heading hierarchy (h1 → h2 → h3, no skipping)
- `prefers-reduced-motion` respected for animations
- `aria-label` on icon-only buttons

## Landing Page Sections
The page consists of these sections in order:
1. **Navigation** -- logo, nav links, theme toggle button
2. **Hero** -- headline, subheadline, CTA button, hero image/illustration
3. **Features** -- 3-column grid of feature cards with icons
4. **Testimonials** -- customer quotes in a card layout
5. **Pricing** -- 3-tier pricing cards with a highlighted "popular" option
6. **CTA** -- final call-to-action banner
7. **Footer** -- links, copyright, social icons

## Code Quality
- No inline styles
- No `!important`
- No JavaScript for layout (CSS only)
- Comments for non-obvious logic only
- Format: 2-space indentation
```

Ask Claude to create this file:

```
> Read the CLAUDE.md instructions from my message above and create the CLAUDE.md file exactly as specified.
```

Or paste it into a new `CLAUDE.md` file manually.

### 3.4 Verify Claude Reads It

Restart Claude Code (exit and relaunch), then:

```
> What are the design tokens I should use for spacing?
```

Claude should respond with the exact spacing scale from your `CLAUDE.md`. If it does, your guidelines are working.

> **Checkpoint:** You have a detailed `CLAUDE.md` that defines your design system, architecture, naming conventions, and component rules. Claude Code will now follow these for every task.

---

## Part 4: The "Vague Prompt" Build

**Duration: ~45 minutes**

### 4.1 The Experiment

Before we build our real landing page, we're going to see what happens when you give Claude Code vague, minimal instructions. This demonstrates *why* all the setup in Parts 1-3 matters.

### 4.2 Set Up a Separate Directory

We'll build the vague version in a subdirectory so we can compare later:

```
> Create a directory called "vague-build" and inside it create a landing page for a SaaS product called "FlowSync".
> It should have a hero section, features, pricing, and a footer. Make it look modern.
```

That's it. No design tokens. No component guidelines. No file structure rules. Just "make it look modern."

### 4.3 Observe What Happens

While Claude builds this, pay attention to the decisions it makes on its own:

- [ ] What file structure does it choose?
- [ ] Does it use CSS variables or hardcoded values?
- [ ] Is there a consistent spacing system?
- [ ] Are colors systematic or random?
- [ ] What naming convention does it use?
- [ ] How does it handle responsive design?
- [ ] Is there any theming capability?
- [ ] Would another developer understand the structure?

### 4.4 Take a Screenshot

Once it's built:

```
> Open vague-build/index.html in Playwright and take a screenshot
```

Look at the result. It probably looks... fine. Maybe even good. But inspect the code:

```
> Show me all the unique color values used in vague-build/
```

```
> Show me all the unique font-size values used in vague-build/
```

You'll likely find a mess of inconsistent, hardcoded values. This is the problem -- it works, but it doesn't scale. Every AI-generated page will look slightly different. There's no system.

### 4.5 Document Your Findings

Take notes on what you observe. We'll compare this directly with the detailed-prompt build at the end.

Common issues you'll find:
- Hardcoded hex colors everywhere
- Inconsistent spacing (23px here, 48px there, 15px somewhere else)
- No CSS custom properties
- Inline styles or overly specific selectors
- Everything in one massive CSS file
- No dark mode
- Accessibility gaps (missing focus styles, poor contrast)

> **Checkpoint:** You've seen the "vague prompt" approach and its limitations. Keep this build for comparison. Now let's do it right.

---

## Part 5: Design System Foundation

**Duration: ~45 minutes**

Now we build the real landing page in the project root, guided by our `CLAUDE.md`. The difference starts immediately.

### 5.1 Create the CSS Reset

```
> Create reset.css following the project guidelines. Include a modern CSS reset
> that normalizes browser defaults, sets box-sizing to border-box, removes
> default margins and padding, and ensures images are responsive. Include the
> prefers-reduced-motion media query to disable animations for users who
> prefer reduced motion.
```

**What to look for:** Claude should create a clean, well-commented reset that respects the guidelines.

### 5.2 Create Design Tokens

```
> Create tokens.css with all the design tokens defined in CLAUDE.md.
> Include the complete color scales (primary blue, neutral gray, accent amber)
> in HSL format, the spacing scale, typography scale, border radii, and shadows.
> Also define the semantic theme aliases (--bg-primary, --text-primary, etc.)
> on :root for the light theme, and override them inside [data-theme="dark"]
> for the dark theme.
```

**What to look for:** Every value from `CLAUDE.md` should be represented. The dark theme overrides should be comprehensive.

### 5.3 Create Utility Classes

```
> Create utilities.css with utility classes for:
> - Text alignment (text-center, text-left, text-right)
> - Display (flex, grid, block, hidden)
> - Flex utilities (flex-col, items-center, justify-between, gap-1 through gap-8)
> - Spacing (margin and padding utilities using the spacing scale: m-1 through m-16, p-1 through p-16)
> - Text sizes (text-xs through text-6xl mapping to token values)
> - Font weights (font-normal, font-medium, font-semibold, font-bold)
> - Width (w-full, max-w-sm, max-w-md, max-w-lg, max-w-xl)
> - A .container class with max-width and auto margins
> - A .sr-only class for screen reader text
> All utilities must reference CSS custom property tokens, not hardcoded values.
```

### 5.4 Verify the Foundation

```
> Create a minimal index.html that loads all three CSS files in the correct order
> (reset.css, tokens.css, utilities.css) and includes a heading that says
> "Design System Test" with a few paragraphs using different utility classes.
> Then open it in Playwright and take a screenshot.
```

Check that the fonts, spacing, and colors all come through correctly.

### 5.5 Visual Verification with Playwright

```
> Take a screenshot of the current page. Then add data-theme="dark" to the
> html element and take another screenshot. Show me both so I can verify
> the theme tokens work.
```

This is the power of the Playwright MCP -- Claude can visually verify its own work.

> **Checkpoint:** You have a complete design system foundation: reset, tokens (with dark mode), and utilities. Every value is systematic and consistent. Compare this to the vague build's CSS.

---

## Part 6: Component-Driven Build

**Duration: ~60 minutes**

Now we build each section as a proper component, one at a time. Each prompt is detailed and references the guidelines.

### 6.1 Create components.css (Empty Shell)

```
> Create components.css as an empty file with section comments for each
> component we'll build: Navigation, Hero, Feature Card, Testimonial Card,
> Pricing Card, CTA Banner, and Footer. Use this format for section dividers:
> /* ========================================
>    Component Name
>    ======================================== */
```

### 6.2 Navigation Component

```
> Build the Navigation component in both index.html and components.css.
>
> HTML structure:
> - <header> with class "nav"
> - Contains a .nav__container (use the .container utility for max-width)
> - Left: .nav__logo with the text "FlowSync" as a styled <a>
> - Center: .nav__links as a <nav> with <ul> containing links: Features, Pricing, Testimonials
> - Right: .nav__actions containing a theme toggle button (moon/sun icon using ☀️/🌙 emoji for now) and a "Get Started" button
>
> CSS requirements:
> - Use BEM naming throughout
> - Sticky positioning at the top
> - Backdrop blur effect on scroll (background with alpha)
> - All spacing from tokens
> - Responsive: hamburger menu concept on mobile (links hidden, just show logo + actions)
> - Theme toggle button: .nav__theme-toggle with aria-label="Toggle theme"
>
> Take a Playwright screenshot when done.
```

### 6.3 Hero Section

```
> Build the Hero section below the navigation in index.html and add styles to components.css.
>
> HTML structure:
> - <section> with class "hero" and id="hero"
> - .hero__container (centered, max-width)
> - .hero__content with:
>   - <h1> class "hero__title": "Sync your workflow.\nShip with confidence."
>   - <p> class "hero__subtitle": "FlowSync brings your team's tools, tasks, and timelines into one place. Less context-switching, more shipping."
>   - .hero__actions: Two buttons -- "Start Free Trial" (primary, large) and "Watch Demo" (outline, large)
>   - .hero__stats: A row of 3 mini stats -- "10k+ Teams", "99.9% Uptime", "4.9★ Rating"
>
> CSS requirements:
> - Generous vertical padding (use --space-24 top and bottom)
> - Title uses --text-5xl on desktop, --text-3xl on mobile
> - Subtitle uses --text-xl with --text-secondary color, max-width of 40ch
> - Button styles: .btn, .btn--primary (filled with primary color), .btn--outline (bordered)
> - Stats row uses subtle borders between items
> - Center-aligned text and content
> - Subtle gradient or pattern background using primary color at very low opacity
>
> Take a Playwright screenshot when done.
```

### 6.4 Features Section

```
> Build the Features section in index.html and components.css.
>
> HTML structure:
> - <section> with class "features" and id="features"
> - .features__container with a section heading:
>   - <h2> class "section__title": "Everything you need to ship faster"
>   - <p> class "section__subtitle": "Powerful features that adapt to how your team works"
> - .features__grid: A grid of 6 feature cards
> - Each .feature-card contains:
>   - .feature-card__icon: A colored circle with an emoji icon
>   - .feature-card__title: Feature name (<h3>)
>   - .feature-card__description: One-sentence description (<p>)
>
> Feature content:
> 1. ⚡ "Real-time Sync" - "Changes propagate instantly across all connected tools and team members."
> 2. 🔒 "Enterprise Security" - "SOC 2 certified with end-to-end encryption and SSO support."
> 3. 📊 "Smart Analytics" - "Track team velocity, bottlenecks, and delivery predictions."
> 4. 🔌 "200+ Integrations" - "Connect with GitHub, Slack, Jira, Figma, and every tool you love."
> 5. 🤖 "AI Automation" - "Automate repetitive tasks with intelligent workflow triggers."
> 6. 🌍 "Global CDN" - "Lightning-fast performance with edge nodes on every continent."
>
> CSS requirements:
> - 3 columns on desktop, 2 on tablet, 1 on mobile
> - Cards have subtle border, border-radius --radius-lg, padding --space-8
> - Cards lift on hover (translateY -2px + shadow-lg transition)
> - Icon circles are 48px with light primary background
> - Section title and subtitle are centered
> - Use gap-8 between grid items
>
> Take a Playwright screenshot when done.
```

### 6.5 Testimonials Section

```
> Build the Testimonials section in index.html and components.css.
>
> HTML structure:
> - <section> with class "testimonials" and id="testimonials"
> - Centered section title: "Loved by teams worldwide" with subtitle "See what our customers are saying"
> - .testimonials__grid: 3 testimonial cards
> - Each .testimonial-card contains:
>   - .testimonial-card__quote: The quote text in <blockquote>
>   - .testimonial-card__author: A row with:
>     - .testimonial-card__avatar: A colored circle with initials
>     - .testimonial-card__info: Name (<strong>) and role/company (<span>)
>
> Testimonial content:
> 1. "FlowSync replaced 4 separate tools for us. Our sprint velocity increased by 35% in the first month." -- Sarah Chen, VP Engineering at TechCorp
> 2. "The AI automation feature alone saves our team 10 hours per week. It's like having an extra team member." -- Marcus Johnson, CTO at StartupXYZ
> 3. "Best-in-class integrations. We connected our entire stack in under an hour." -- Amara Okafor, Lead Developer at ScaleUp
>
> CSS requirements:
> - 3 columns on desktop, 1 on mobile
> - Cards have background --bg-secondary, padding --space-8, radius --radius-lg
> - Quote text is --text-lg with --text-secondary color
> - Large quotation mark decorative element (CSS ::before pseudo-element)
> - Avatar circles are 40px with different background colors per card
> - Section has a subtle different background (--bg-secondary) to break up the page
>
> Take a Playwright screenshot when done.
```

### 6.6 Pricing Section

```
> Build the Pricing section in index.html and components.css.
>
> HTML structure:
> - <section> with class "pricing" and id="pricing"
> - Centered section title: "Simple, transparent pricing" with subtitle "No hidden fees. Cancel anytime."
> - .pricing__grid: 3 pricing cards
> - Each .pricing-card contains:
>   - .pricing-card__header: plan name and description
>   - .pricing-card__price: dollar amount with "/month" suffix
>   - .pricing-card__features: <ul> of included features with checkmark (✓) prefix
>   - .pricing-card__cta: A full-width button
>
> Pricing content:
> 1. **Starter** ($0/month) - "For individuals and small projects"
>    Features: Up to 5 projects, Basic integrations, Community support, 1GB storage
>    Button: "Get Started" (outline style)
>
> 2. **Pro** ($29/month) - "For growing teams" -- THIS IS THE POPULAR/HIGHLIGHTED CARD
>    Features: Unlimited projects, All integrations, Priority support, 100GB storage, AI automation, Analytics dashboard
>    Button: "Start Free Trial" (primary/filled style)
>    Add a .pricing-card--popular modifier with a "Most Popular" badge
>
> 3. **Enterprise** ($99/month) - "For large organizations"
>    Features: Everything in Pro, SSO & SAML, Dedicated account manager, Custom SLA, Unlimited storage, API access
>    Button: "Contact Sales" (outline style)
>
> CSS requirements:
> - 3 columns on desktop, stack on mobile
> - Popular card is visually elevated: primary color border, slight scale(1.05), shadow-xl
> - "Most Popular" badge is absolutely positioned at top-center of the popular card
> - Price number uses --text-5xl and --font-bold
> - Feature list items have --space-3 gap, checkmarks in --color-success
> - Cards have consistent padding --space-8
>
> Take a Playwright screenshot when done.
```

### 6.7 CTA Banner

```
> Build the CTA Banner section in index.html and components.css.
>
> HTML structure:
> - <section> with class "cta-banner"
> - .cta-banner__container (centered, constrained width)
> - <h2>: "Ready to transform your workflow?"
> - <p>: "Join 10,000+ teams already shipping faster with FlowSync."
> - .cta-banner__actions: "Start Free Trial" button (large, white/inverse style) and "Schedule a Demo" link
>
> CSS requirements:
> - Full-width section with primary color gradient background
> - White text on the gradient background
> - Generous padding (--space-16 vertical)
> - Centered text
> - Inverse button style (white bg, primary text) for the CTA
> - Subtle pattern or overlay for visual interest
>
> Take a Playwright screenshot when done.
```

### 6.8 Footer

```
> Build the Footer in index.html and components.css.
>
> HTML structure:
> - <footer> with class "footer"
> - .footer__container with a 4-column grid:
>   - Column 1 (Brand): FlowSync logo text, one-line tagline, social icons row (use ◯ circles as placeholder icons)
>   - Column 2 (Product): heading "Product", links: Features, Pricing, Integrations, Changelog
>   - Column 3 (Company): heading "Company", links: About, Blog, Careers, Press
>   - Column 4 (Legal): heading "Legal", links: Privacy, Terms, Security, GDPR
> - .footer__bottom: Full-width bar with "© 2026 FlowSync. All rights reserved." and a "Back to top" link
>
> CSS requirements:
> - Dark background (--color-neutral-900) with light text regardless of theme
> - 4 columns on desktop, 2 on tablet, 1 on mobile
> - Links styled with --color-neutral-400, hover to white
> - Bottom bar has top border --color-neutral-800
> - Padding --space-16 top, --space-8 bottom
>
> Take a Playwright screenshot of the complete page when done.
```

> **Checkpoint:** All components are built with detailed, structured prompts that reference the design system. Every component uses BEM naming, design tokens, and follows the CLAUDE.md guidelines.

---

## Part 7: Theming & Polish

**Duration: ~30 minutes**

### 7.1 Theme Toggle Script

```
> Create theme.js that:
> 1. Checks localStorage for a saved theme preference on page load
> 2. Falls back to the system preference using prefers-color-scheme media query
> 3. Sets the data-theme attribute on the <html> element
> 4. Adds a click handler to the .nav__theme-toggle button that:
>    - Toggles between "light" and "dark"
>    - Updates the data-theme attribute
>    - Saves the preference to localStorage
>    - Updates the button icon (☀️ for dark mode, 🌙 for light mode)
> 5. Uses an IIFE to avoid global scope pollution
> 6. Include the script at the end of <body> in index.html
```

### 7.2 Skip-to-Content Link

```
> Add a skip-to-content link as the very first element inside <body> in index.html.
> It should:
> - Link to #main with text "Skip to main content"
> - Be visually hidden until focused (use .sr-only styles + :focus override)
> - When focused, appear as a fixed bar at the top of the viewport
> Add the id="main" to the <main> element.
```

### 7.3 Smooth Scroll & Active Nav

```
> Add to main.css:
> - scroll-behavior: smooth on html
> - scroll-padding-top equal to the nav height so anchored sections aren't hidden behind the sticky nav
>
> Add CSS for a .nav__link--active state that highlights the current section's nav link.
```

### 7.4 Full Visual Review

```
> Open index.html in Playwright and do the following:
> 1. Take a full-page screenshot in light mode at 1280px wide
> 2. Toggle to dark mode and take another full-page screenshot
> 3. Set the viewport to 375px wide (mobile) and screenshot in light mode
> 4. Tell me if you see any visual issues: overlapping elements, text contrast
>    problems, broken layouts, or spacing inconsistencies. Fix any issues you find.
```

This is where Playwright MCP truly shines -- Claude acts as its own QA reviewer.

### 7.5 Final Fixes

Based on the Playwright review, Claude may find and fix issues. Common ones:

- Text that's too small on mobile
- Buttons too close together on small screens
- Dark mode color contrast issues
- Elements overflowing on narrow viewports

Let Claude fix these. Then verify again:

```
> Take final screenshots of the complete page at desktop and mobile widths in
> both light and dark themes. Confirm everything looks good.
```

> **Checkpoint:** Your landing page is complete with light/dark theming, accessibility features, and has been visually verified across viewport sizes.

---

## Part 8: Compare & Reflect

**Duration: ~15 minutes**

### 8.1 Side-by-Side Code Comparison

Now let's see the difference between the vague build and the detailed build:

```
> Compare the CSS from vague-build/ with the CSS from our main build.
> Show me:
> 1. How many unique color values each uses
> 2. How many unique spacing values each uses
> 3. Whether each uses CSS custom properties
> 4. The file structure difference
> 5. Whether BEM or any naming convention is used
> Give me a summary table.
```

### 8.2 Visual Comparison

```
> Open vague-build/index.html in Playwright and screenshot it.
> Then open index.html and screenshot it.
> Describe the visual differences.
```

### 8.3 Key Takeaways

After comparing, you should see:

| Aspect | Vague Prompt Build | Detailed Prompt Build |
|--------|-------------------|----------------------|
| Color values | 15-30+ unique hex codes | Systematic scale from tokens |
| Spacing | Random px values | Consistent 8px-based scale |
| CSS variables | Few or none | 50+ design tokens |
| File structure | 1-2 monolithic files | 6 organized files |
| Dark mode | None | Full theme system |
| Naming | Inconsistent | BEM throughout |
| Accessibility | Minimal | Skip link, focus styles, ARIA |
| Maintainability | Low (hardcoded everything) | High (change a token, change the world) |

### 8.4 The Lessons

1. **AI is only as good as your instructions.** Claude Code is incredibly capable, but it needs direction. A vague prompt gives you a vague result.

2. **CLAUDE.md is your most powerful tool.** It turns Claude from a freelancer who guesses at your preferences into a team member who knows your codebase and conventions.

3. **Design systems + AI = consistency at speed.** By defining tokens, conventions, and component rules upfront, you get AI-generated code that actually looks like one person wrote it.

4. **MCP (Playwright) closes the feedback loop.** When Claude can see its own output, it catches visual bugs and layout issues that pure code generation misses.

5. **Detailed prompts save time.** It feels slower to write a detailed prompt, but you spend less time fixing and regenerating. The net result is faster and better.

6. **Think in components, prompt in components.** One component per prompt, with clear structure, keeps output focused and testable.

---

## Bonus Challenges

If you finish early, try these:

1. **Add animations:** Ask Claude to add subtle entrance animations to the feature cards using `@keyframes` and `animation` properties, respecting `prefers-reduced-motion`.

2. **Add a mobile menu:** Implement a hamburger menu that opens a slide-out navigation panel on mobile.

3. **Add a new section:** Ask Claude to add a "How It Works" section with a 3-step process and numbered steps. See if it automatically follows your design system.

4. **Break the guidelines:** Temporarily delete `CLAUDE.md` and ask Claude to add a new feature. Does the new code match the existing style without guidelines?

---

## Wrapping Up

You've learned the complete workflow for AI-assisted web development:

1. **Install and configure** Claude Code
2. **Set up tools** (MCP servers like Playwright) that extend Claude's capabilities
3. **Write guidelines** (CLAUDE.md) that ensure consistent, high-quality output
4. **Build systematically** with design tokens, components, and detailed prompts
5. **Verify visually** using Playwright to catch issues early
6. **Iterate and refine** with Claude as your pair programming partner

The gap between a vague prompt and a detailed prompt isn't just cosmetic -- it's the difference between throwaway code and production-ready code. Your investment in setup and guidelines pays dividends on every single prompt.

> Now go build something amazing. 🚀
