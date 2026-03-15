# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Jubdi is a static tourism/lifestyle website for Kufri (Shimla, Himachal Pradesh). It's a purely static HTML/CSS/JS site deployed on Cloudflare Workers with no backend.

## Commands

```bash
# Development - watch mode, rebuilds CSS on file changes
npm run dev

# Production build - minified Tailwind CSS output
npm run build

# Image optimization - converts raw_photos/ → dist_photos/ as WebP
python scripts/image_processor.py

# Deploy (Cloudflare Workers)
npx wrangler deploy
```

No tests or linting are configured.

## Architecture

**Static multi-page site** with the following structure:
- `index.html` — homepage
- `about/`, `blog/`, `contact/` — each is a directory with its own `index.html`
- `blog/` has nested subdirectories per post (e.g. `blog/local-life/winter-in-kufri/`)

**CSS:** Tailwind CSS v4. Source is `src/assets/css/input.css`, output is `dist/tailwind.css` (included in HTML). Custom brand color `--color-brand: #3d634d`. Dark/light mode uses CSS variables toggled via a `dark` class on `<html>`.

**JavaScript** (no bundler — plain `<script>` tags):
- `src/assets/js/check_theme.js` — runs early to apply saved theme before paint (avoid flash)
- `src/assets/js/view_mode_toggle.js` — toggle button handler, persists to localStorage
- `src/assets/js/mail.js` — contact form opens `mailto:` link, no backend
- `src/assets/js/analytics.js` — Google Analytics (G-YLGBHPCRX0)

**Images:** Hosted on `images.jubdi.com` (Cloudflare R2). HTML uses `<picture>` with `srcset` for responsive WebP images at 3 sizes (mobile 400px, tablet 800px, desktop 1200px). The `scripts/image_processor.py` script (requires Pillow) generates these from `raw_photos/`.

**Deployment:** `wrangler.jsonc` configures Cloudflare Workers serving the repo root as static assets at `jubdi.com` and `www.jubdi.com`.
