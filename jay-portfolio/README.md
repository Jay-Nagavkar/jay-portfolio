# Jay Nagavkar — Interactive Portfolio

An interactive, motion-driven developer portfolio for **Jay Jagdish Nagavkar** (Software & Full-Stack Developer, AI/ML & Data Science Engineer), built with **React 19**, **Vite 8**, **Tailwind CSS v4**, **GSAP (ScrollTrigger)**, **Lenis**, and **HTML5 Canvas**.

---

## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Key Features & Sections](#key-features--sections)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Customization](#customization)
- [Contact & Links](#contact--links)

---

## Overview

This portfolio showcases software engineering work, applied AI/ML & edge computer vision projects, GenAI workflow automation experience, certifications, and campus leadership in a dark-themed (`#050505`), high-contrast editorial layout with interactive Canvas 2D physics, scroll choreography, and keyboard-first navigation.

---

## Tech Stack

| Category | Technologies |
| --- | --- |
| **Framework & Build** | React 19 (`react`, `react-dom`), Vite 8 (`@vitejs/plugin-react`) |
| **Styling & Typography** | Tailwind CSS v4 (`@tailwindcss/vite`), Plus Jakarta Sans, Montserrat, Instrument Serif, JetBrains Mono |
| **Animation & Scroll** | GSAP (`gsap`, `ScrollTrigger`), Lenis smooth scrolling (`lenis`) |
| **Graphics & Audio** | HTML5 Canvas 2D (particle physics, Breakout mini-game, fluid smoke), Web Audio API (opt-in synthesized SFX) |
| **Icons & Linting** | `lucide-react`, Oxlint (`oxlint` with `react` & `oxc` plugins) |

---

## Key Features & Sections

### Global UX & Interactive Systems
- **Preloader (`Preloader.jsx`)** — Animated intro sequence that unlocks Lenis smooth scrolling and refreshes `ScrollTrigger` once complete.
- **Sticky Navbar (`Navbar.jsx`)** — Active-section tracking via `ScrollTrigger`, mobile drawer, Command Palette trigger, and an opt-in **Sound Effects (SFX)** toggle.
- **Command Palette (`CommandPalette.jsx`)** — Keyboard-accessible (`Cmd+K` / `Ctrl+K`) quick launcher for jumping to sections, inspecting featured projects, downloading `Resume.pdf`, copying email, and opening external profiles.
- **Magnetic Contextual Cursor (`CustomCursor.jsx`)** — Custom dot-and-ring pointer that morphs into contextual pill labels on interactive elements (automatically disabled on touch devices and when `prefers-reduced-motion` is enabled).
- **Opt-in Web Audio SFX (`utils/soundEngine.js`)** — Synthesized UI ticks, hero shockwave audio, paddle bounces, and combo brick-hit tones using the browser's `AudioContext` (muted by default).
- **Accessibility & Performance** — Respects `prefers-reduced-motion`, caps canvas animations, and includes OpenGraph, Twitter Card, and SEO metadata in `index.html`.

### Page Sections
1. **Hero (`Hero.jsx`)** — Interactive HTML5 Canvas particle portrait (`/portrait.png` with procedural fallback) featuring cursor repulsion, spring-damped return physics, ambient particles, and click-triggered shockwaves.
2. **Intro & Experience (`IntroSection.jsx`)** — Editorial bio, academic background (University of Mumbai B.E. AI & DS; IIT Madras B.Sc. Data Science), and internship timeline (Jio Platforms Limited, HolisticLifeLearn, Imarticus Learning).
3. **Tech Marquee (`TechMarquee.jsx`)** — Multi-row continuous marquee highlighting AI/ML, Web/Mobile, and Data/Cloud technologies.
4. **Capabilities / Services (`ServicesAccordion.jsx`)** — Expandable accordion covering Frontend & Interactive Web UI, Backend Systems & REST APIs, Applied AI & Edge Computer Vision, GenAI & Workflow Automation, and Data Analytics & Dashboards.
5. **Selected Work (`ProjectsSection.jsx`)** — Alternating project showcase with custom phone/laptop device mockups and a project details modal for:
   - **KHEL setu** — Offline-First AI Fitness PWA (MediaPipe, WebAssembly, FastAPI, SQLite, IndexedDB, Docker)
   - **BLIND vision** — Real-time Android Object Detection for Visually Impaired (Kotlin, YOLOv5, TFLite, TTS)
   - **CROP disease AI** — Offline Agricultural Diagnostics Android App (Kotlin, TensorFlow, TFLite)
   - **TREKKING management** — Full-Stack IITM Trekking Platform (Python, Flask, SQLAlchemy, SQLite, Jinja2)
6. **The Shelf (`LabShelf.jsx`)** — Horizontal scroll-linked showcase for certifications (Google, Stanford/Coursera, NPTEL, etc.) and leadership roles (SHAIDS President, Codeamble 2026 Hackathon Lead, IIC, etc.).
7. **Playable Breakout (`BreakoutGame.jsx`)** — Interactive HTML5 Canvas Breakout mini-game where the bricks spell out `HELLO WORLD` using a custom 5x5 bitmap font.
8. **Contact (`ContactSection.jsx`)** — Interactive fluid dark-smoke canvas backdrop with direct email, phone, resume download, and social links.

---

## Project Structure

```text
jay-portfolio/
├── public/
│   ├── Resume.pdf              # Downloadable resume
│   ├── favicon.svg             # Site favicon
│   ├── icons.svg               # SVG icon sprite
│   └── portrait.png            # Portrait sampled by the Hero particle canvas
├── src/
│   ├── components/
│   │   ├── BreakoutGame.jsx    # Playable "HELLO WORLD" Canvas Breakout game
│   │   ├── CommandPalette.jsx  # Cmd/Ctrl+K quick navigation & action palette
│   │   ├── ContactSection.jsx  # Contact section with fluid dark-smoke canvas
│   │   ├── CustomCursor.jsx    # Magnetic contextual cursor
│   │   ├── Hero.jsx            # Interactive particle portrait & shockwave hero
│   │   ├── IntroSection.jsx    # Bio, education, and internship experience
│   │   ├── LabShelf.jsx        # Horizontal scroll-linked certifications & leadership
│   │   ├── Navbar.jsx          # Fixed header, active section state & SFX toggle
│   │   ├── Preloader.jsx       # Initial loading overlay
│   │   ├── ProjectsSection.jsx # Project cards, device mockups & detail modal
│   │   ├── ServicesAccordion.jsx # Expandable capabilities list
│   │   └── TechMarquee.jsx     # Infinite tech stack marquee rows
│   ├── data/
│   │   └── portfolioData.js    # Centralized profile, nav, experience, projects & certs data
│   ├── utils/
│   │   └── soundEngine.js      # Web Audio API synthesizer for UI & game SFX
│   ├── App.jsx                 # Root layout, Lenis + GSAP ScrollTrigger orchestration
│   ├── index.css               # Tailwind v4 theme tokens, custom scrollbar & keyframes
│   └── main.jsx                # React entry point
├── .oxlintrc.json              # Oxlint configuration
├── index.html                  # HTML shell, Google Fonts & SEO/OG metadata
├── package.json                # Dependencies and npm scripts
└── vite.config.js              # Vite + React + Tailwind v4 configuration
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm** (comes with Node.js)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Jay-Nagavkar/jay-portfolio.git
   cd jay-portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

---

## Available Scripts

| Script | Command | Description |
| --- | --- | --- |
| `dev` | `vite` | Starts the local Vite dev server with HMR |
| `build` | `vite build` | Builds the production bundle into `dist/` |
| `lint` | `oxlint` | Runs Oxlint checks across the codebase |
| `preview` | `vite preview` | Locally previews the production build |

---

## Customization

- **Content & Portfolio Data**: Edit [src/data/portfolioData.js](src/data/portfolioData.js) to update `profile`, `navLinks`, `introText`, `education`, `experience`, `techStackRows`, `services`, `projects`, `certifications`, and `leadership`.
- **Portrait & Resume**: Replace `public/portrait.png` and `public/Resume.pdf` with your own assets.
- **Theme & Typography**: Update color tokens (`--color-bg`, `--color-surface`, `--color-stone-panel`, etc.) and font families in [src/index.css](src/index.css).

---

## Contact & Links

- **Name**: Jay Jagdish Nagavkar
- **Location**: Airoli, Navi Mumbai, India
- **Email**: `jay.nagavkar@gmail.com`
- **GitHub**: [github.com/Jay-Nagavkar](https://github.com/Jay-Nagavkar)
- **LinkedIn**: [linkedin.com/in/jay-nagavkar-6b9546233](https://www.linkedin.com/in/jay-nagavkar-6b9546233/)
- **LeetCode**: [leetcode.com/u/eMOtdImI85](https://leetcode.com/u/eMOtdImI85/)
