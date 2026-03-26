# Workshop: Building Websites with AI (Claude Code)

A hands-on workshop for frontend developers to learn how to build consistent, component-driven, themed web applications using Claude Code as your AI development partner.

## What You'll Build

A complete design-system-driven landing page built entirely through AI-assisted development -- from installing Claude Code to shipping a polished, themed, component-based website. You'll build the same page twice: once with vague instructions and once with detailed, structured prompts -- and see the dramatic difference in output quality.

## What You'll Learn

- Installing and configuring Claude Code CLI
- Understanding Claude Code tools, skills, and slash commands
- Setting up MCP servers (Playwright for browser testing)
- Writing effective CLAUDE.md project guidelines
- Building a design system with tokens, components, and themes
- Structuring prompts for consistent, high-quality AI output
- The critical difference between vague and detailed AI instructions

## Prerequisites

- Basic HTML, CSS, and JavaScript knowledge
- A terminal (macOS, Linux, or WSL on Windows)
- Node.js 18+ installed
- An Anthropic API key (or Claude Pro/Max subscription)
- A code editor (VS Code recommended)
- Google Chrome (for Playwright and DevTools)

## Getting Started

1. Clone this repository
   ```bash
   git clone https://github.com/pendictive/pen-workshop-ai-web-dev.git
   cd pen-workshop-ai-web-dev
   ```
2. Open `WORKSHOP.md` and follow the step-by-step guide
3. Check the `solution/` directory at any time to see the reference implementation

## Duration

~5-6 hours (with breaks)

## Repo Structure

```
pen-workshop-ai-web-dev/
├── README.md              # This file
├── WORKSHOP.md            # Full step-by-step workshop guide
├── examples/
│   ├── CLAUDE.md          # Reference CLAUDE.md template you can copy
│   ├── AGENTS.md          # How to create custom agents (.claude/agents/)
│   ├── PROMPTS.md         # Vague vs detailed prompt comparisons
│   └── settings-local.json # MCP server configuration example
├── solution/
│   ├── CLAUDE.md          # Project guidelines reference
│   ├── index.html         # Complete landing page
│   ├── tokens.css         # Design tokens (colors, spacing, type)
│   ├── reset.css          # CSS reset
│   ├── components.css     # Component styles
│   ├── utilities.css      # Utility classes
│   ├── main.css           # Layout and page-level styles
│   └── theme.js           # Light/dark theme toggle
└── .gitignore
```

## Workshop Parts

| Part | Title | Duration | Focus |
|------|-------|----------|-------|
| 1 | Installation & Setup | 30 min | Install Claude Code, verify it works |
| 2 | Tools, Skills & MCP | 45 min | Explore built-in capabilities, set up Playwright |
| 3 | Project Guidelines | 30 min | Write a CLAUDE.md for consistent output |
| 4 | The "Vague Prompt" Build | 45 min | Build a page with minimal instructions |
| 5 | Design System Foundation | 45 min | Tokens, reset, utilities with detailed prompts |
| 6 | Component-Driven Build | 60 min | Build components with structured prompts |
| 7 | Theming & Polish | 30 min | Dark/light mode, final touches |
| 8 | Compare & Reflect | 15 min | Side-by-side comparison, lessons learned |

## Solution

The `solution/` directory contains the complete, working reference implementation with teaching comments explaining every decision.

> No build step needed -- just open the HTML files in Chrome.
