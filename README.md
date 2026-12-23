# COPG Next — website

Landing page for [COPG Next](https://github.com/kevxngg/COPG-Next), the open-source per-app device spoofing module for Android.

Static HTML, CSS and JavaScript, served by GitHub Pages. The latest version shown on the page is read from the GitHub releases API.

To preview locally: `python -m http.server` and open http://localhost:8000.

After editing `index.html` or `i18n.js`, run `node build.js`: it regenerates the page for each language and `sitemap.xml`.
