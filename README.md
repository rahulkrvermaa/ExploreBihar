# Aapan Bihar — आपन बिहार (BiharVerse)

> **Real Places. Real Stories. Timeless Bihar.**

**Aapan Bihar** is an interactive digital heritage museum and cultural documentary exploring all **38 districts of Bihar** through authentic Mithila and Anga art traditions, bilingual storytelling (**English & Hindi**), an interactive geographic atlas, and photorealistic **3D & Gaussian Splatting** heritage reconstructions.

![Aapan Bihar — Heritage Wall Hero](docs/screenshots/hero-wall.png)

---

## Visual Tour

|                      Gateway Scroll Transition                      |               Documentary Chapters (`/explore`)                |
| :-----------------------------------------------------------------: | :------------------------------------------------------------: |
| ![Gateway Transition](docs/screenshots/hero-gateway-transition.png) | ![Documentary Chapters](docs/screenshots/explore-chapters.png) |

|   District Profile & 5-Photo Gallery (`/districts/gaya`)   |
| :--------------------------------------------------------: |
| ![District Gallery](docs/screenshots/district-gallery.png) |

---

## Key Features

- **Heritage Wall Hero & Cinematic Journey:** Photographed lime-plaster wall texture, framed Mithila artworks, a carved sandstone cusped archway framing the River Ganga at Patna, and a continuous GSAP + ScrollTrigger + Lenis scroll transition into 8 documentary chapters.
- **All 38 Districts of Bihar (`/districts`):** Complete bilingual (`en` / `hi`) profiles covering headquarters, administrative divisions, historical context, geography & natural landscape, living culture, local flavours, places to discover, and a curated **5+ image gallery** per district.
- **Interactive Heritage Atlas (`/atlas`):** MapLibre GL JS map built on Census 2011 district boundaries (`EPSG:4326`), featuring 10 verified landmarks, cursor scroll zoom, bilingual search, category filters, and real elevation terrain mode.
- **3D Photogrammetry & Gaussian Splatting (`/experiences/3d`):**
  - **Mode A (Three.js):** Manokamna Temple (Darbhanga) October 2023 photogrammetry GLB (`16.30 MB`) with guided camera presets, interactive hotspots, and `GraphicsQuality` controls (`Auto / Low / Medium / High`).
  - **Mode B (PlayCanvas):** Manokamna Temple September 2024 Gaussian Splatting capture (`34.93 MB`, `2,145,109` splats).
- **Ambient Soundscape & Bilingual Narration:** Optional toggleable ambient audio (`Flowing River` / `Natural Breeze`) and browser speech narration with expandable text transcripts.
- **Bilingual & Accessible:** Full English and Hindi (`i18next` + Devanagari webfonts), keyboard navigation, skip links, and `prefers-reduced-motion` support.

---

## Quick Start

**Prerequisites:** Node.js 20+ (verified on Node.js v24.19.0 / npm 11.6.0)

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Available Scripts

| Command                           | Description                                                     |
| --------------------------------- | --------------------------------------------------------------- |
| `npm run dev`                     | Start Vite development server                                   |
| `npm run build`                   | Type-check (`tsc -b`) and build production bundle               |
| `npm run preview`                 | Preview the production build locally                            |
| `npm run test`                    | Run Vitest + React Testing Library suite                        |
| `npm run lint`                    | Run ESLint across the codebase                                  |
| `npm run typecheck`               | Run TypeScript compiler checks (`--noEmit`)                     |
| `npm run format` / `format:check` | Format or verify formatting with Prettier                       |
| `npm run assets:validate`         | Verify all 197 asset manifest records and local WebP files      |
| `npm run content:validate`        | Verify chapters, 38 districts, timelines, 3D slots, and sources |
| `npm run models:validate`         | Verify 3D GLB/PLY registry headers and SHA-256 checksums        |

---

## Technology Stack

- **Frontend & UI:** React 19, TypeScript (strict), Vite, React Router DOM, Tailwind CSS v4, Lucide React
- **Motion & Scroll:** GSAP, `@gsap/react`, ScrollTrigger, Lenis
- **Maps & 3D:** MapLibre GL JS, Three.js (`GLTFLoader` + `OrbitControls`), PlayCanvas (`GaussianSplatViewer`)
- **Typography & i18n:** `i18next`, `react-i18next`, Cormorant Garamond, Inter, Noto Serif/Sans Devanagari
- **Testing & Quality:** Vitest, React Testing Library, ESLint, Prettier

---

## Project Structure

```text
Bihar/
├── docs/screenshots/        # Visual showcase captures for README
├── data/asset-manifest.json # Verified media & attribution registry
├── public/assets/           # Images, videos, 3D GLB/PLY models, audio, GeoJSON
├── scripts/                 # Asset, content, and 3D model validation scripts
└── src/
    ├── animations/          # GSAP + ScrollTrigger + Lenis controller
    ├── app/                 # App shell, providers, and lazy-loaded router
    ├── components/          # Heritage frames, layout, media, and navigation
    ├── data/                # 8 chapters, 38 districts, landmarks, timelines, sources
    ├── features/            # Hero, 3D/Splat viewers, MapLibre Atlas, audio & narration
    ├── i18n/                # English & Hindi translations
    ├── pages/               # Route pages (Home, Explore, Atlas, Districts, 3D, About)
    └── tests/               # Automated Vitest test suites
```

---

Made with ❤️ in Bihar · [Rahul Verma — Developer & Problem Solver](https://my-portfolio01432.vercel.app/)
