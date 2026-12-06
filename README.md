# Image Pixel Sorter

Sorts an uploaded image's pixels by their squared distance to black. The sorting runs in a Web Worker so the page stays responsive.

Built with React, Vite and Tailwind CSS, and deployed as a static site by `.github/workflows/deploy.yml`.

## Development

```bash
npm install
npm run dev
```

The app is served at `http://localhost:5173`.

## Production build

```bash
npm run build
```

The static site is written to `dist/`.
