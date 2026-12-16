# Singodiya Fitness website

Static website (HTML, CSS, JavaScript). No build step or installs needed.

## Structure

- `index.html`: page content and SEO tags
- `css/style.css`: all styling (light and dark mode, responsive)
- `js/main.js`: settings at the top (phone, plans, timings), gallery and lightbox
- `images/`: your photos (see `images/README.txt` for file names)

## Add your details

Open `js/main.js` and fill in `CONFIG` at the top. Empty fields stay hidden, so nothing fake is shown.

## Run locally

Double-click `index.html`, or run `python3 -m http.server` in this folder and open http://localhost:8000
(The gallery detects photos best through a local server or a real host.)

## Put it online (free)

Drag this folder into Netlify Drop (app.netlify.com/drop) or upload it to GitHub Pages or Cloudflare Pages.
