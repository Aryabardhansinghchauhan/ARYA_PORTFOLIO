# Arya Bardhan Singh Chauhan — 3D Developer Portfolio

An interactive, futuristic 3D personal portfolio built with **React**, **JavaScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, **Framer Motion**, and **Lucide Icons**.

Every bio fact, project architecture flow, technology tag, language ratio, and link is grounded in Arya's real GitHub repositories (`VirtualAssistant`, `LPGenius`, `BaZar-frontend`, and `arya-portfolio`).

## Features

- **Procedural 3D Observatory Scene**: Custom GLSL Fresnel plasma core, dark metallic nucleus, faceted geodesic shells, 3 counter-rotating gyroscope rings, orbiting project beacons, starfield constellation, and a custom-shaded perspective horizon grid.
- **Interactive 3D Orbit Mode**: Toggle **Inspect 3D** from the navbar or hero to freely drag and orbit around the sculpture.
- **WebGL Graceful Fallback**: Automatically falls back to a CSS radial aurora + cyber-grid if WebGL is unavailable or encounters an error.
- **Interactive Skills Matrix**: Category filter tabs and clickable skills showing which actual repositories use each technology.
- **Deep-Dive Project Case Studies**: Clicking **Case Study** opens an accessible modal with verified system architecture flow, key inspected modules, engineering highlights, GitHub language ratios, and live/source links.
- **Verified Experience & Credentials Timeline**: Includes education, The EV Club (VIT Bhopal) leadership, Meta & IBM Coursera certifications, and a direct Resume PDF download link.
- **Working Contact Form**: Wired to Web3Forms API with validation, spam honeypot, status feedback, and one-click email copy.
- **Accessibility & SEO**: Semantic landmarks, skip-to-content link, `prefers-reduced-motion` support, focus outlines, Open Graph tags, Twitter Cards, and JSON-LD `Person` structured data.

## Tech Stack

- **Framework:** React 18 + Vite 5
- **Styling:** Tailwind CSS 3 + Custom Glassmorphism Design System
- **3D Engine:** Three.js + React Three Fiber + Drei
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Contact Form:** Web3Forms API

## Local Setup

```bash
git clone https://github.com/Aryabardhansinghchauhan/ARYA_PORTFOLIO.git
cd ARYA_PORTFOLIO
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Environment Variables (Optional)

Copy `.env.example` to `.env` if you want to override the default public Web3Forms access key:

```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import `ARYA_PORTFOLIO` in [Vercel](https://vercel.com).
3. Keep the detected **Vite** preset:
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. (Optional) Add `VITE_WEB3FORMS_ACCESS_KEY` under **Project Settings → Environment Variables**.
5. Deploy.

## Folder Structure

```text
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── canvas/       # 3D scene (QuantumCore, ParticleField, HorizonGrid, PortfolioScene)
│   │   ├── layout/       # Navbar, ScrollRail, Footer
│   │   ├── sections/     # Hero, About, Skills, Projects, ProjectModal, Experience, Contact
│   │   └── ui/           # GlassCard, SectionHeading, CustomCursor, Preloader
│   ├── data/
│   │   └── portfolioData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```
