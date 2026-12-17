# Aman Yadav: portfolio

A single-page portfolio (Next.js 16, Tailwind CSS 4) with a scroll-scrubbed portrait:
96 WebP frames painted on one canvas, picked by scroll position. No animation libraries.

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

## Replace the portrait frames

The frames in `public/video-frames/` are made from one still image (`../assets/portrait.jpg`):
the picture sits in a soft-edged window and the camera pushes in toward the face as you scroll.
To rebuild them from a still image (needs Python with Pillow):

```bash
python scripts/still-to-frames.py ../assets/portrait.jpg
# --focus 0.51,0.41 sets the point to push in toward (fractions of the image width, height)
```

To use a real video instead (4 to 6 s, 16:9, camera on a tripod):

```bash
npm run frames -- path/to/portrait.mp4
# transparent background (e.g. exported from a background remover as WebM):
npm run frames -- path/to/portrait.webm --alpha
```

This writes 96 desktop frames (1920x1080) and 96 phone frames (960x540, `mobile/`).
Phones use the small set because 96 decoded full-HD frames need about 800 MB of memory.

Each section lands on a fixed frame: Home 0, About 19, Skills 38, Projects 57, Experience 76, Contact 95.

## Deploy

Live at https://aman-yadav-dev.vercel.app (Vercel project `aman-yadav-portfolio`).
Every push to `main` deploys automatically.

The site URL used for link previews, `sitemap.xml` and `robots.txt` is set in
`src/lib/site-url.ts`. If you move to a custom domain, change `PRODUCTION_URL` there
(or set `NEXT_PUBLIC_SITE_URL` in Vercel).

## Where things are

| File | What it does |
| --- | --- |
| `src/components/ScrollPortrait.tsx` | Canvas, frame loading, scroll → frame logic |
| `src/lib/progress.ts` | Shares the smoothed scroll progress without re-rendering React |
| `src/components/Header.tsx` | Floating pill nav, active link, progress line, mobile menu |
| `src/components/sections/*` | The six sections |
| `src/app/globals.css` | Colour tokens, `.glass`, `.chip`, buttons, portrait edge mask |
| `scripts/make-frames.mjs` | Video → frames |
