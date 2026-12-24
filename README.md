# Aman Yadav: portfolio

A single-page portfolio (Next.js 16, Tailwind CSS 4). In the hero, a portrait made of
particles scatters as you scroll and lands as a table of results. No animation libraries.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build
```

## Change the content

All text, links, stats, skills, projects and credentials live in `src/data/site.ts`.
Components only read from it. Search that file for `TODO` to find what is still missing.

- Resume: put the file at `public/docs/resume.pdf`, then set `profile.resumeUrl` to `"/docs/resume.pdf"`.
- Project screenshots: put 1600x1000 WebP files in `public/projects/` and set `image` on the project.
- Certificates: put PDFs in `public/docs/` and set `pdfUrl` / `verifyUrl` on the credential.

## Replace the portrait

`public/portrait-cutout.webp` (hero), `public/portrait-particles.png` (its particles) and
`public/portrait.webp` (About) are made from `public/video-frames/frame-095.webp` (needs Python with Pillow):

```bash
python scripts/portrait-particles.py
```

For a different picture, change `SOURCE`, the crops and the `FIGURE` outline in that script.

The other files in `public/video-frames/`, `scripts/make-frames.mjs` and
`scripts/still-to-frames.py` belong to the previous scroll-video design and are not used by the site.

## Deploy

Live at https://aman-yadav-dev.vercel.app (Vercel project `aman-yadav-portfolio`).
Every push to `main` deploys automatically.

The site URL used for link previews, `sitemap.xml` and `robots.txt` is set in
`src/lib/site-url.ts`. If you move to a custom domain, change `PRODUCTION_URL` there
(or set `NEXT_PUBLIC_SITE_URL` in Vercel).

## Where things are

| File | What it does |
| --- | --- |
| `src/components/HeroStage.tsx` | Particle portrait that turns into the results panel |
| `src/components/ProjectVisual.tsx` | Diagrams on the project cards |
| `src/components/Header.tsx` | Floating pill nav, active link, progress line, mobile menu |
| `src/components/sections/*` | The six sections |
| `src/app/globals.css` | Colour tokens, `.card`, `.chip`, buttons, hero layout |
| `scripts/portrait-particles.py` | Makes the two portrait images |
