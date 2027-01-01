# Blair Page — The Deep Portfolio

**By Blair Page (Blairyfairy)** · Immersive underwater 3D professional portfolio.

**Live destination after deployment:** https://blairyfairy.github.io/Blair-Deep-Portfolio/

**Original portfolio:** https://blairyfairy.github.io/BlairPage/

## What this is
An interactive 3D underwater gallery with procedurally animated fish, coral, particles, illuminated clickable reef stations, an accessible 2D navigation drawer, responsive mobile layout, and real links to Blair Page's current portfolio, projects, ATS research, Credly profile and games.

## Stack
- Next.js 15 (App Router, static export)
- React 19, React Three Fiber 9, Three.js, Drei
- TypeScript and Tailwind CSS 3
- Procedural Three.js fish and reef geometry, **not** externally sourced Blender models
- Blender-compatible future asset pipeline documented below

## Start locally
```bash
npm install
npm run dev
```
Open http://localhost:3000. To test production build run `npm run build` and serve the `out` directory with a static HTTP server.

## Publish to GitHub Pages
1. Create a **public** GitHub repository named **`Blair-Deep-Portfolio`**.
2. Upload all files in this ZIP to the repository root, including `.github/workflows/deploy.yml`.
3. Under **Settings → Pages**, set **Source: GitHub Actions**.
4. Push to `main`; GitHub Actions will install dependencies, type-check, build static pages and deploy `out/`.
5. Your page should become available at https://blairyfairy.github.io/Blair-Deep-Portfolio/ after a successful workflow.

**Important:** `next.config.mjs` has a hardcoded repository name for the production base path. If you rename the repository, change `repo` there too. This is a static deployment; no Next.js server is needed.

## Controls
- Drag to orbit, scroll/pinch to zoom, click glowing reef stations.
- **Explore reef** opens an alternative 2D navigation drawer.
- **High detail / Lite mode** reduces the animated fish count for lower-power devices.
- Links open the existing portfolio and project pages in a new tab.

## Content and brand
`data/portfolio.ts` contains the six stations and their external links. Keep factual claims current with the primary BlairPage portfolio. Supplied Blair Page presentation art appears under `public/assets`. The circular profile is cropped from the supplied presentation artwork; use an original approved portrait asset if replacing it. No credentials are fabricated.

## Blender pipeline (optional upgrade)
The shipped fish are modeled procedurally in Three.js so the site runs without Blender. To add custom Blender models: create low-poly, optimized models; apply transforms; bake textures; export `.glb` (glTF 2.0); place in `public/models/`; load using `useGLTF` from Drei. Aim for small textures, limited draw calls, and mobile-friendly geometry.

## Credits and rights
**Website concept and portfolio presentation: Blair Page / Blairyfairy.** The project is an independent portfolio built on open-source web libraries. Third-party product names and marks remain their respective owners' property. The supplied personal brand photographs/art are not offered under a blanket open-source license.

- GitHub: https://github.com/Blairyfairy
- LinkedIn: https://www.linkedin.com/in/blairpagedrakemccoy/
- Original portfolio: https://blairyfairy.github.io/BlairPage/

## Verification note
Source files and ZIP structure were checked locally. npm dependencies were unavailable in the current execution environment, so a full Next.js production build and visual browser test have not been completed here; GitHub Actions performs the first real build.
