# Raj Parekh — personal site

Personal site and blog for Raj Parekh, served by GitHub Pages from `master` at https://raj.parekhs.co/.

## Structure

- `index.html` — home page
- `assets/site.css` — one stylesheet for every page: system fonts, one column, light and dark
- `assets/img/` — small WebP screenshots used on the home page
- `blog/index.html` — list of posts; `blog/<slug>/index.html` — one folder per post, media in `media/`
- `blog/blog.css` — post-only components (tables, charts, figures, screenshots), built on the site tokens
- `favicon.svg`, `apple-touch-icon.png`, `og-image.png`, `site.webmanifest`, `robots.txt`, `sitemap.xml`

## Adding a post

1. Copy an existing post folder to `blog/<new-slug>/` and replace the content.
2. Add it to the top of the list in `blog/index.html` and to the Writing list on `index.html`.
3. Add its URL to `sitemap.xml`.

No JavaScript, no web fonts, no third-party requests.
