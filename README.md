# Software Engineer Portfolio

A modern, single-page portfolio site for a software engineer. The site is built with semantic HTML5, modern CSS, and a small amount of vanilla JavaScript for interactivity.

## Features

- Single-page layout with smooth scrolling navigation
- Responsive design that adapts to mobile, tablet, and desktop viewports
- Sticky navigation with accessible, keyboard-friendly menu toggle
- Animated section reveals using the Intersection Observer API (respects reduced motion preferences)
- Hero, About, Skills, Projects, and Contact sections
- Contact form with in-browser success messaging and easily customisable hand-off
- Social and contact links for professional profiles
- Thoughtful typography, spacing, and colour system for a professional aesthetic

## Project structure

```
├── index.html      # Main HTML document
├── styles.css      # Global styles and layout rules
├── script.js       # Navigation, animations, and form enhancements
├── package.json    # Repository metadata (no build tooling required)
├── package-lock.json
└── .gitignore
```

## Getting started

No build step or tooling is required—open `index.html` locally in your browser or serve the directory with any static file server.

```
npx serve .
```

## Customisation

- Update personal information, links, and content directly in `index.html`
- Tweak colours, font stacks, spacing, and layout tokens in the `:root` section of `styles.css`
- Adjust animation behaviour, navigation breakpoint, and form handling in `script.js`

The layout is organised with utility classes (`.section`, `.container`, `.stack`) to make further edits approachable. All call-to-action buttons share the `.button` pattern to keep styling consistent.

## Accessibility & performance

- Semantic landmarks (`header`, `main`, `section`, `footer`) provide clear structure
- Skip link for keyboard users
- Accessible form labels and live region feedback
- Reduced motion support disables animations where requested
- Lightweight fonts and no external dependencies beyond Google Fonts

## Deployment

Because the site is static, you can deploy it to any static hosting provider (e.g. GitHub Pages, Netlify, Vercel, Cloudflare Pages). Simply upload the contents of this directory.
