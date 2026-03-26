# Example CLAUDE.md -- Web Application Guidelines

> This is a reference CLAUDE.md that you can copy and adapt for your own projects.
> Place it in the root of your project directory. Claude Code reads it automatically.

## Project Overview

<!-- What is this project? One or two sentences. -->
A single-page marketing website for [ProductName] built with vanilla HTML, CSS, and JavaScript. No frameworks, no build tools.

## Tech Stack

- HTML5 (semantic elements only)
- CSS3 (custom properties, no preprocessors)
- Vanilla JavaScript (ES6+, no frameworks)
- No npm dependencies for the frontend

## File Structure

```
index.html          # Single HTML page
tokens.css          # Design tokens (CSS custom properties)
reset.css           # CSS reset/normalize
components.css      # Component styles (BEM naming)
utilities.css       # Utility classes
main.css            # Page layout and composition
theme.js            # Theme toggle (light/dark)
```

## CSS Rules

### Architecture
- All visual values must be defined as CSS custom properties in `tokens.css`
- Never use hardcoded colors, spacing, or font sizes in component/utility files
- Mobile-first responsive design using `min-width` media queries

### Naming
- BEM naming convention for all component classes: `.block__element--modifier`
- No IDs for styling -- only classes
- Utility classes use short descriptive names: `.flex`, `.text-center`, `.gap-4`

### Design Tokens
- Colors in HSL format with scales: `--color-{name}-{50-900}`
- Spacing on an 8px base: `--space-{1,2,3,4,6,8,12,16,24}`
- Typography: `--text-{xs,sm,base,lg,xl,2xl,3xl,4xl,5xl,6xl}`
- Radius: `--radius-{sm,md,lg,xl,full}`
- Shadows: `--shadow-{sm,md,lg,xl}`

### Theming
- Light theme is default (tokens on `:root`)
- Dark theme via `[data-theme="dark"]` on `<html>`
- Semantic aliases: `--bg-primary`, `--text-primary`, `--border-color`, etc.
- Theme preference persisted in `localStorage`

## HTML Rules

- Semantic elements: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- All images must have `alt` attributes
- All interactive elements must be keyboard accessible
- Use `<button>` for actions, `<a>` for navigation
- Load CSS in order: reset → tokens → components → utilities → main

## Accessibility

- WCAG 2.1 AA minimum
- Color contrast: 4.5:1 normal text, 3:1 large text
- Focus indicators on all interactive elements
- Skip-to-content link as first body element
- Proper heading hierarchy (h1 → h2 → h3, no skipping)
- `prefers-reduced-motion` respected
- `aria-label` on icon-only buttons

## Component Rules

Every component must:
1. Use BEM naming
2. Reference only design tokens (no hardcoded values)
3. Be self-contained (no dependency on parent context)
4. Support both light and dark themes
5. Be responsive without component-specific media queries where possible

## Code Quality

- No inline styles
- No `!important` (except in reduced-motion media query)
- No JavaScript for layout
- 2-space indentation
- Comments for non-obvious logic only
