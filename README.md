# Porto Studio

Portfolio of Yoga Imam Sumbadri, video editor. A dark, editing-suite take on the same content as `brutalism-porto`, built with React, Vite and Framer Motion.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`, with a real HTML file for every page.

## Edit the content

| What | Where |
| --- | --- |
| The four kinds of work, their videos, and the clips on the opening timeline | `src/data/work.js` |
| Story, subtitles, before and after, process, experience, tools, contact | `src/data/profile.js` |
| Videos and images | `public/` |
| Page titles and descriptions | `src/lib/meta.js` |
| Colours | `src/styles/global.css` |
| Link preview image (1200 x 630) | `public/og-image.png` |

## Before sharing it

- Everything in `public/sample/` is free stock footage from coverr.co, not my work. Replace it in both data files, then delete the folder.
- Search engines are told to stay away while any `/sample/` file is in use. That lifts by itself once they are replaced.
- Set `SITE_URL` to the site's address when building (Vercel does this by itself). It is used for link previews and the sitemap.
