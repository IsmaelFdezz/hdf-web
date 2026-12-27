# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server with HMR (localhost:5173)
npm run build     # Type-check (tsc -b) + production build
npm run lint      # Run ESLint across the project
npm run preview   # Preview the production build locally
```

There are no tests configured in this project.

## Architecture

**HDF Web** is a single-page marketing/informational website for HDF Campo (an agricultural/livestock organization). Built with React 19 + TypeScript + Vite + Tailwind CSS 4.

### Component Structure

```
src/
├── components/
│   ├── layout/      # Header with responsive hamburger menu and smooth-scroll nav
│   └── sections/    # One component per page section (Hero, Sponsors, Servicios, Comunidad, SobreNosotros, Contacto)
├── App.tsx          # Root: defines scrollToSection() and passes it as prop to Header
├── main.tsx         # Entry point
└── index.css        # Global styles / Tailwind imports
```

### Navigation Pattern

`App.tsx` provides a `scrollToSection(id: string)` function that drives all navigation. Each section component receives an `id` attribute (e.g. `servicios`, `sobre-nosotros`, `comunidad`, `sponsors`, `contacto`). The `Header` receives `scrollToSection` as a prop and calls it on nav link clicks.

### Design Tokens

Colors are hardcoded throughout components (not in a Tailwind config):
- Primary: `#a63a2b` (rustic red)
- Dark: `#212121` (charcoal)
- Light background: `#f5f5f5`

### Tailwind CSS 4

The project uses Tailwind CSS v4 integrated via the Vite plugin (`@tailwindcss/vite`). This version uses a different setup than v3 — configuration is done in CSS rather than `tailwind.config.js`.
