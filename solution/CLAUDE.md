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

### Components
Every component must:
1. Use BEM naming
2. Reference only design tokens for values
3. Be self-contained
4. Support both light and dark themes
5. Be responsive

### Theme System
- Light theme is default (tokens defined on `:root`)
- Dark theme applied via `[data-theme="dark"]` on `<html>`
- Theme toggle persists via `localStorage`

### Accessibility
- WCAG 2.1 AA compliance minimum
- Focus indicators on all interactive elements
- Skip-to-content link
- Proper heading hierarchy
- `prefers-reduced-motion` respected

## Code Quality
- No inline styles
- No `!important`
- Comments for non-obvious logic only
- Format: 2-space indentation
