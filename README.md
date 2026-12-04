# Amandeep Sagar — Full Stack Developer Portfolio

Interactive developer portfolio combining editorial typography, WebGL2 liquid-glass shaders, Three.js / React Three Fiber 3D graphics, and GSAP scroll choreography.

## Live Demo

- **GitHub Pages**: `https://amand965.github.io/` *(or `https://amand965.github.io/<repo-name>/` depending on your repository name)*

## Highlights

- **Editorial Hero**: Animated ink-splash intro, duotone cursor spotlight, 3D interactive hardcover project carousel, and self-writing build notes.
- **WebGL2 FluidType Headers**: Real-time chromatic aberration & liquid-chrome trail shaders across section titles.
- **Pinned Scroll Zoom Gallery**: 10-chapter visual story journey driven by GSAP `ScrollTrigger` (`pin` + `scrub`) with synchronized titles.
- **Interactive 3D Stage & WhatsApp Modal**: Multi-layered GLSL multicolor glass cube (`Three.js` + `@react-three/fiber` + `@react-three/drei`) with direct WhatsApp dispatch to `+91 91497 01709`.
- **Resume Sections**: Filterable project showcase (`Grand Azure HMS`, `Admission Expert / LedgerFlow`, `Sonandi Dairy Farm`, `BookMyTractors`, `Aqua Pure Water`, and more), experience, technical stack, and education.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
- **3D & Shaders**: Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`), Custom GLSL Shaders (`vite-plugin-glsl`), Blender (`.glb`/`.gltf` ready in `public/models/`)
- **Animation**: GSAP (`ScrollTrigger`, `@gsap/react`), Motion (`motion/react`), Theatre.js (`@theatre/core`, `@theatre/r3f`, `@theatre/studio`)
- **Deployment**: GitHub Pages (`gh-pages` + `.github/workflows/deploy.yml`)

## Quick Local Commands

```bash
# Install dependencies
npm install

# Start development server (add ?studio to URL for Theatre.js Studio)
npm run dev

# Type-check TypeScript
npm run typecheck

# Build for production (outputs to dist/)
npm run build

# Preview production build locally
npm run preview
```

## Deploying to GitHub Pages

1. Push your repository to `main` on GitHub.
2. Open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions** (uses `.github/workflows/deploy.yml`).
3. Alternatively, deploy manually from your machine using:
   ```bash
   npm run deploy
   ```
