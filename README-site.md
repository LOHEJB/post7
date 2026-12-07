# my-photography

A small Astro static site for a personal photography archive.

## Local preview
```sh
npm install
npm run dev
```

## Production build
```sh
npm run build
npm run preview
```

## GitHub Pages
The site is configured for the project repository `LOHEJB/post7` with:
- Site URL: https://lohejb.github.io
- Base path: `/post7`

Pushes to `main` trigger the workflow in `.github/workflows/deploy.yml`.
In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.

## Content structure
- `public/images/`: original image files
- `src/data/gallery.ts`: gallery metadata
- `src/content/journal/`: future journal entries
- `src/pages/`: Home, Gallery, Journal, and About pages
