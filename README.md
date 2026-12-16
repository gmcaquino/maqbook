# maqBook

Personal site of Miguel Aquino. Plain HTML, no build step: open `index.html` in a browser, or run `python3 -m http.server` here.

- `index.html`: the whole site (home with work and notes, `#about` page, `#p0`..`#p3` project pages)
- `stack-icons.js`: tech-stack strip in the hero
- `site.js`: everything else the page does (projects, routing, menus)

All scripts are external files on purpose: the page's Content Security Policy only allows scripts from this site, so inline `<script>` blocks and `onclick=` attributes won't run. Fonts come from Google Fonts, which the policy allows. See [SECURITY.md](SECURITY.md) to report a problem.

Not published yet. GitHub Pages is off on purpose, and the page carries `noindex` until launch.
