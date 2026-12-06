# Zakariya Sayed — portfolio

Drop-style home: the name falls into a pile and reassembles; brand cards can be thrown or clicked to open a case study. Cobalt and lime.

## Editing

- **All text, numbers and projects:** `lib/data.ts`
- **Add your photo:** save a square image as `public/photo.jpg`, then set `photo: "/photo.jpg"` in `lib/data.ts`
- **Project images:** `public/work/<project>/` (WebP, numbered 01, 02, …)

## Run locally

```bash
npm ci
npm run dev
```

## Publish

Pushing to `main` builds and deploys to GitHub Pages automatically (`.github/workflows/deploy-pages.yml`).
Live at https://jpwx-dax.github.io/Zakariya/
