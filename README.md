# JPIECK.S — portfolio

High-motion, brutalist security-research portfolio for **Jpieck.s**. React + Vite +
Tailwind v4 + Motion (Framer Motion) + Lenis. Placeholder-free: every string comes
from `src/data/site.js`.

## Run

```powershell
npm install
npm run dev      # http://localhost:5199
npm run build    # -> dist/
npm run preview
```

`base` is `./`, so `dist/` can be dropped on GitHub Pages, Netlify or any static host.

## Structure

| Path | Purpose |
| --- | --- |
| `src/App.jsx` | page assembly, preloader gate, deep-link scroll |
| `src/components/Preloader.jsx` | 0–100 % memory-dump boot, vertical wipe reveal |
| `src/components/Navbar.jsx` | sticky bar, live sys metadata, mobile menu |
| `src/components/Hero.jsx` | stacked JPIECK.S wordmark, floating visor, parallax, meta rail |
| `src/components/Marquee.jsx` | edge-to-edge lime ticker |
| `src/components/Projects.jsx` | bento grid, hover inversion to lime |
| `src/components/LatestPosts.jsx` | editorial table of the six writeups |
| `src/components/AboutFooter.jsx` | bio, magnetic GET IN TOUCH, footer |
| `src/components/CustomCursor.jsx` | dot + trailing ring, expands to a labelled pill |
| `src/lib/hooks.js` | Lenis setup, parallax, magnetic pull, count-up, fine-pointer |
| `src/data/site.js` | all copy, projects, posts, nav |
| `src/index.css` | theme tokens, grain, outline type, `clamp()` type scale |

## Assets

- `public/brand/visor.png` — the mecha visor with a transparent background,
  produced from `~/Downloads/logo.png` by `scripts/cutout_logo.py`
  (border flood fill along luminance + chroma, detached grit removed, slit cleared).
- `public/brand/visor-sm.png` — 420 px variant.
- `public/brand/icon-*.png` — favicons.

Regenerate the cutout after replacing the source art:

```powershell
python scripts/cutout_logo.py    # needs numpy, scipy, pillow
```

## Notes

- Writeups link to the published archive at
  `https://jpiecks.github.io/Jpieck.s/`. Set `ARCHIVE` in `src/data/site.js` if it moves.
- Custom cursor, magnetic buttons and parallax only run on `(hover: hover) and (pointer: fine)`.
- Lenis and the boot animation are skipped under `prefers-reduced-motion`.
- Animations stick to `transform`/`opacity` so the scroll stays GPU-composited.
