# Zawar Naqvi's portfolio

A static portfolio with a homepage, two professional case studies, and a printable public résumé. The site uses TypeScript templates, HTML, and CSS. The build has no package dependencies.

## Build and preview

Use Node.js 22.18 or later.

```sh
npm run build
npm run check
npm run preview
```

The build writes to `dist/`. Open `dist/index.html` directly for an offline preview, or use the URL printed by the preview server. Edit text and verified public profile links in `src/content.ts` and styles in `public/styles.css`, then rebuild.

## Cloudflare Pages

Connect this repository to Cloudflare Pages. Set the build command to `npm run build` and the output directory to `dist`. Set `NODE_VERSION` to a supported Node.js version at or above 22.18. The GitHub profile copy is in `PROFILE_README.md`.

The case studies use a written account of the work. Keep company source code and private materials out of the project.
