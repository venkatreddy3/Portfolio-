# Dubba Sai Venkat Reddy — Portfolio

Personal portfolio for **Dubba Sai Venkat Reddy** (B.Tech CSE — AI & ML, Vardhaman College of Engineering), showcasing AI/ML, Data Analytics, Full-Stack Web & Mobile, Salesforce, and Database projects.

Built as a **100% client-side application** that compiles into both a standard Vercel static bundle (`client/dist/index.html`) and a zero-dependency standalone HTML file (`portfolio.html`) with embedded styles, scripts, favicon, and downloadable CV PDF.

---

## Highlights

- **Standalone Single-File Architecture:** `client/vite.config.js` includes a custom `singleFilePlugin` that inlines CSS, JavaScript (`iife`), SVG favicon, and `Venkatreddy_cv.pdf` directly into `client/dist/index.html` and copies it to `portfolio.html` at the repository root.
- **Interactive Hero Data-Lab:** Live Hyderabad (`IST`) clock, focus telemetry bars, clickable 3-stage pipeline inspector, and interactive tool stack switcher.
- **Specialities:** Bento showcase for **Salesforce**, **App Development**, **Web Development**, **UI / UX Design**, and **Database Management** with platform logos and custom SVG doodles.
- **Featured GitHub Projects:** Custom SVG artwork, category filters, modal specs, and direct **Repo** / **Live Site** links for:
  - [FinTrack — Local AI Finance Agent](https://github.com/venkatreddy3/FiananceAgent)
  - [SwarmRescue](https://github.com/venkatreddy3/swarmrescue) ([Live Demo](https://swarmrescue-web.vercel.app))
  - [EmotionDetect](https://github.com/venkatreddy3/EmotionDetect)
  - [OurSpace](https://github.com/venkatreddy3/OurSpace) ([Live Site](https://our-space-kiri10.vercel.app))
  - [NDECMS — Digital Evidence System](https://github.com/venkatreddy3/National-Digital-Evidence-Case-Management-System-NDECMS-)
- **Credentials & Experience:** Emertxe IoT Internship, 5 verified certifications (including **Salesforce Certified Agentforce Specialist**), clean Education Timeline, Skills & Capabilities matrix, offline CV PDF download, and direct `mailto:` contact form with one-click email copy.
- **Dark & Light Themes:** Warm obsidian (`#0d0d0c`) and archival paper (`#f3efe6`) themes with signal vermilion (`#ff5a36` / `#e14722`), architectural grid backdrop, and pointer spotlight.

---

## Tech Stack

- **Frontend:** React 19, Vite 6, Tailwind CSS v4, Framer Motion, Lenis, Zustand, React Router (`HashRouter`), React Hook Form, React Icons
- **Single-File Build:** Custom Rollup/Vite `singleFilePlugin` in `client/vite.config.js`
- **Optional Backend (`server/`):** Express, Mongoose, Nodemailer, Multer, Sharp (kept in `server/` for optional local API use; the deployed frontend runs completely standalone from `client/src/data/profile.js`)

---

## Project Structure

```text
Portfolio-/
├── client/                  # React + Vite frontend
│   ├── public/              # Static assets (favicon.svg, icons.svg, Venkatreddy_cv.pdf)
│   ├── src/
│   │   ├── assets/          # Bundled CV PDF
│   │   ├── components/      # Common UI (Navbar, BackgroundLayer, LoadingScreen, Footer) & modules
│   │   ├── data/profile.js  # Single source of truth for portfolio content
│   │   ├── layouts/         # MainLayout
│   │   ├── pages/           # HomePage
│   │   ├── services/api.js  # Client-only data & mailto contact handler
│   │   ├── store/           # Zustand UI & theme stores
│   │   └── styles/          # Tailwind CSS v4 tokens & theme utilities
│   ├── eslint.config.js
│   ├── package.json
│   └── vite.config.js       # Single-file HTML bundler
├── server/                  # Optional Express + MongoDB API (see server/.env.example)
├── portfolio.html           # Ready-to-open standalone single-file portfolio build
├── vercel.json              # Vercel build & output configuration
└── README.md
```

---

## Getting Started

### Option 1: Open Standalone HTML (No Server Required)
Double-click `portfolio.html` in your file explorer to open the complete portfolio directly in your browser.

### Option 2: Run Frontend Dev Server
```bash
cd client
npm install
npm run dev
```

### Option 3: Build Production Single-File Bundle
```bash
cd client
npm run build
```
This outputs `client/dist/index.html` and updates `portfolio.html` at the repository root.

### Lint Check
```bash
cd client
npm run lint
```

---

## Deploying to Vercel

This repository includes a root `vercel.json` preconfigured for Vite:
- **Install Command:** `cd client && npm install`
- **Build Command:** `cd client && npm run build`
- **Output Directory:** `client/dist`

Import the repository in Vercel and deploy directly — no environment variables are required for the standalone frontend.

---

## License

See [LICENSE](./LICENSE).
