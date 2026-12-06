# Zakariya Sayed — portfolio

Bento-grid home page with a case-study page for each project. Slides show on the page as a swipeable gallery (no PDFs).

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
