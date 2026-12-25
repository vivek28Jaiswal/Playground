# Vivek Visualss — 3D Interactive Poster Portfolio

A minimalist, editorial portfolio built with **React**, **Three.js / React Three Fiber**, **GSAP**, and **Tailwind CSS**, featuring a custom WebGL 3D poster sculpture, scroll-reactive paper-bending physics, kinetic cutout typography, and responsive `dvh` layouts for desktop and mobile.

---

## Features

- **5-Stage 3D Poster Intro**: Rapid center image sequence → tight centered card stack → smooth `CustomEase` scale-down & curved spiral unfold → arc-length-spaced tilted 3D ring → continuous orbital motion.
- **Scroll-Reactive Rotation & Inertia**: Scrolling boosts orbital speed in the scroll direction (forward or reverse) with dual-stage damping that settles smoothly back to normal speed.
- **GLSL Paper-Wrapper Physics**: Custom vertex shader (`POSTER_VERTEX_SHADER`) bends the top and bottom edges of each poster sheet like flexible film during fast scrolling, driven by a 2nd-order damped spring.
- **Hover to Pause & Click to Inspect**: Hovering any 3D poster smoothly pauses the ring; clicking opens a full-screen split-screen detail view (`PosterDetailModal`) with `Esc` support.
- **Kinetic Typography**: Cutout rolling-text (`RollingText`) and directional arrow hover animations across navigation, socials, and CTAs, plus responsive line-by-line cutout reveals (`RevealParagraph` & `RevealLine`).
- **Mobile-First `dvh` Layout**: Dedicated mobile header with `Menu` drawer (`MobileMenuModal`), bottom bio block, and `100dvh` viewport sizing.

---

## Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **3D & Shaders**: Three.js + `@react-three/fiber` + custom GLSL
- **Animation**: GSAP (`CustomEase`)
- **Icons**: `@phosphor-icons/react`
- **Fonts**: `Inter` (Medium 500 & Bold 700) + `Instrument Serif`

---

## Step-by-Step Setup

### 1. Prerequisites
Make sure you have **Node.js (v18 or higher)** and **npm** installed:
```bash
node -v
npm -v
```

### 2. Clone the Repository
```bash
git clone <your-repo-url>
cd Playground
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run the Development Server
```bash
npm run dev
```
Open the local URL shown in your terminal (usually `http://localhost:5173`).

### 5. Build for Production
```bash
npm run build
npm run preview
```

---

## Project Structure

```text
├── public/
│   └── posters/                 # Local poster images (img1.jpeg - img11.jpeg)
└── src/
    ├── components/
    │   ├── layout/
    │   │   ├── Header.jsx       # Desktop header + mobile top bar
    │   │   └── ModalFooter.jsx  # Shared modal footer
    │   ├── modals/
    │   │   ├── AboutModal.jsx
    │   │   ├── MobileMenuModal.jsx
    │   │   ├── PosterDetailModal.jsx
    │   │   └── ProjectsModal.jsx
    │   ├── sections/
    │   │   └── Hero.jsx         # 3D canvas + mobile bio + Let's Talk CTA
    │   ├── three/
    │   │   ├── PosterRing3D.jsx     # R3F scene, GSAP timeline, scroll & hover physics
    │   │   └── posterRingConfig.js  # GLSL shaders, arc-length ring math, camera Z
    │   └── ui/
    │       ├── BackButton.jsx
    │       ├── RevealLine.jsx
    │       ├── RevealParagraph.jsx
    │       └── RollingText.jsx
    ├── data/
    │   ├── posters.js           # 28 poster URLs + project detail metadata
    │   └── socials.js           # Social links
    ├── hooks/
    │   └── useEscapeKey.js
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

---

## How to Customize It for Yourself

1. **Change Poster Images & Project Details**:
   - Drop your own `.jpg` / `.png` / `.webp` files into `public/posters/`.
   - Update `POSTER_IMAGES` and `getPosterDetail(index)` in `src/data/posters.js`.
2. **Update Your Name, Bio & Social Links**:
   - Edit `src/data/socials.js` with your Instagram, LinkedIn, Behance, and X URLs.
   - Update the name, bio, and services text in `src/components/layout/Header.jsx`, `src/components/sections/Hero.jsx`, and `src/components/modals/AboutModal.jsx`.
3. **Adjust 3D Ring Shape, Speed & Paper Physics**:
   - Edit `baseRx`, `baseRy`, `tiltRad`, `stackScale`, and `POSTER_VERTEX_SHADER` in `src/components/three/posterRingConfig.js`.
   - Adjust `spinSpeed`, scroll sensitivity, or spring `stiffness` / `damping` in `src/components/three/PosterRing3D.jsx`.

---

## How to Use This Repo With Your AI Coding Assistant

If you downloaded or cloned this repo and want an AI assistant (Antigravity, Cursor, Claude, etc.) to customize it for you, open the project folder in your editor and paste any of these prompts:

### Prompt 1 — Rebrand With Your Own Info & Socials
> "Inspect `src/data/socials.js`, `src/components/layout/Header.jsx`, `src/components/sections/Hero.jsx`, and `src/components/modals/AboutModal.jsx`. Replace `Vivek Visualss` with `[Your Name]`, update the bio and services to `[Your Bio & Role]`, and replace the social/CTA links with my links: `[Instagram URL]`, `[LinkedIn URL]`, `[Behance URL]`. Keep the existing layout, fonts, and animations unchanged."

### Prompt 2 — Swap In Your Own Posters & Project Descriptions
> "Look at `src/data/posters.js` and `public/posters/`. Replace `POSTER_IMAGES` with the images I added in `public/posters/`, and update `getPosterDetail(index)` so each poster index returns its own unique `title`, `descriptionLines`, `category`, `services`, and `year`."

### Prompt 3 — Customize Colors & Typography
> "Inspect `index.html` and `src/index.css`. Change the background from `#000000` to `[#YourBg]` and foreground from `#ffffff` to `[#YourText]`, keeping the exact Three.js canvas background in `src/components/three/PosterRing3D.jsx` synced to the same background color."

### Prompt 4 — Tune 3D Speed & Paper Bending Physics
> "In `src/components/three/PosterRing3D.jsx` and `src/components/three/posterRingConfig.js`, adjust the normal `spinSpeed` to `[e.g. 0.18]`, make scroll boost `[stronger/softer]`, and tune the `POSTER_VERTEX_SHADER` paper bend intensity without changing the intro GSAP sequence or ring alignment."
