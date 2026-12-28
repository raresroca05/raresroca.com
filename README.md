# raresroca.com

My personal site: my story, what I do, my portfolio and how to reach me.
Plain HTML, CSS and a little JavaScript. No build step. Hosted on GitHub Pages.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site, one page |
| `styles.css` | The look, light and dark |
| `main.js` | Theme switch, menu highlight, copy email, the career line drawing itself |
| `shots/` | Pictures of my own products, shown on their portfolio cards |
| `404.html` | The "page not found" page GitHub Pages shows |
| `CNAME` | Tells GitHub Pages the site lives at raresroca.com |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |
| `rares-roca-cv.pdf` | The CV behind the "Download CV" buttons |
| `og-image.png` | The picture LinkedIn, Slack and X show when the link is shared |
| `favicon.svg`, `apple-touch-icon.png` | Browser tab and phone home-screen icons |
| `tokens.css` | The names of the new look's colours, sizes and timings. No page loads it yet |
| `brand/` | The new mark as three drawings: the tab icon, one for paper, one for the navy header. No page uses them yet |
| `fonts/` | The new look's three typefaces, cut from the Google Fonts files to Latin and Romanian letters, each with its licence. `rr-serif` is a cut copy of Adobe's Source Serif 4 under another name, because its licence reserves the name "Source" for the untouched font. No page loads them yet |
| `robots.txt`, `sitemap.xml` | Help Google find the page |

## See it on my machine

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.

## Put it on GitHub Pages

1. Create a public repo on GitHub, for example `raresroca05/raresroca.com`.
2. Push this folder to its `main` branch.
3. In the repo: Settings → Pages → Build and deployment → Source: "Deploy from a branch",
   Branch: `main`, folder `/ (root)`. Save.
4. Same page, Custom domain: `raresroca.com`. Save. (The `CNAME` file already says this.)

## Point the domain at GitHub

At the place where raresroca.com is registered, set these DNS records:

| Type | Name | Value |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | raresroca05.github.io |

Remove any other A or AAAA records on `@` first. DNS can take up to a day.
When the check in Settings → Pages turns green, tick "Enforce HTTPS".

Optional, to stop anyone else claiming the domain on GitHub: GitHub profile → Settings →
Pages → Add a domain → `raresroca.com`, then add the TXT record it shows.

## Change something

- Text: edit `index.html`.
- A new CV: replace `rares-roca-cv.pdf` with a file of the same name.
- Colours: the variables at the top of `styles.css`. Each own product's picture sits on a colour
  tile: give its card one of the `tile-` classes from `styles.css` (green, coral, blue, carbon,
  amber, lilac).
- Share picture and phone icon: drawn from `og-image.html` and `apple-touch-icon.html` in the
  `cv/share` folder next to this repo, with headless Chrome. The tab icon is `favicon.svg` itself.
- After a change to `styles.css`, `main.js`, the share picture or an icon: set the `?v=` on its
  links in `index.html` and `404.html` to that day's date (add a letter for a second change the
  same day), so browsers and link previews fetch the new file instead of a saved copy.
