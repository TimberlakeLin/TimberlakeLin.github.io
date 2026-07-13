# Tim Lin — Portfolio

Single-page static portfolio. Plain HTML/CSS/JS — no build step, no framework, no CDN dependencies. Works from a GitHub Pages project page (`username.github.io/repo/`) or served from the filesystem, since every asset/link path is relative.

## Files

| File | Purpose |
|---|---|
| `index.html` | All page content and structure |
| `styles.css` | All styling (dark-neutral theme, one accent color, responsive layout) |
| `main.js` | Scroll-reveal (IntersectionObserver) + the 2nd-Brain project carousel |
| `assets/img/` | Image slots — see `assets/img/README.md` for exact filenames and sizes |
| `assets/pdf/LinSongZe-Resume.pdf` | Resume served by the "Download Resume" button |

## Updating content

Everything is in `index.html` — there's no CMS or data file to edit separately. Sections, top to bottom:

1. **Hero** — name, title, one-line pitch, CTA buttons
2. **How I work** — five cards mapped to Forward Deployed Engineer competencies, each with one concrete receipt
3. **Projects** — 2nd-Brain (flagship, with carousel), Gamuda Technologies, AI Food Planner, Career-Ops
4. **Skills** — Product / AI & Tools / Languages
5. **Experience** — compact timeline
6. **Contact / footer** — email, LinkedIn, GitHub

To change copy, edit the text directly inside the relevant `<section>` in `index.html`. There is no build step — save and refresh.

## Adding images

See `assets/img/README.md` for the exact filenames the site expects and recommended dimensions. Until a real file is dropped in, every image slot shows a deliberate styled placeholder (via each `<img>`'s `onerror` handler) instead of a broken-image icon.

## Deploying to GitHub Pages

1. Push this folder to a repo.
2. In GitHub → Settings → Pages, set the source to the `main` branch, root folder.
3. Update the GitHub link in the footer (`index.html`, footer section) from the placeholder `https://github.com/` to your actual profile URL.
4. All paths in this project are relative, so it works whether the repo is served at the root of `username.github.io` or at a project subpath like `username.github.io/portfolio/`.

## Local preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.
