# Raj Parekh — personal site

Personal site and blog for Raj Parekh, served by GitHub Pages from `master` at https://raj.parekhs.co/.

## Structure

- `index.html` — home page
- `assets/site.css` — one stylesheet for every page, light and dark
- `assets/fonts/` — Schibsted Grotesk, self-hosted, with its licence
- `blog/index.html` — list of posts; `blog/<slug>/index.html` — one folder per post, media in `media/`
- `blog/blog.css` — post-only components (tables, charts, figures, screenshots), built on the site tokens
- `world/index.html` — sends /world to world.parekhs.co
- `favicon.svg`, `apple-touch-icon.png`, `og-image.png`, `site.webmanifest`, `robots.txt`, `sitemap.xml`

## Adding a post

1. Copy an existing post folder to `blog/<new-slug>/` and replace the content.
2. Add it to the top of the list in `blog/index.html`.
3. Add its URL to `sitemap.xml`.

## Home page rules

- Work is written as a problem and how it is solved, with at most one number or diagram beside it.
- The accent colour marks the solution and its result. Problems, and plain facts of scale, stay in the text colour.
- Side projects live on the blog, not the home page.

No JavaScript and no third-party requests. The 60-second dial is CSS; it stops for reduced motion and has a pause button.
