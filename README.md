# raresroca.com

My site: what I build for businesses, the products that prove it, my experience and how to reach me.
Plain HTML, CSS and a little JavaScript. No build step. Hosted on GitHub Pages.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site in English, one page |
| `ro/index.html` | The same page in Romanian, at raresroca.com/ro/. Same elements, links and pictures as `index.html`; only the words differ |
| `tokens.css` | The names of the look's colours, sizes, gaps and timings, light and dark, and the three typefaces. Every page loads it before `styles.css` |
| `styles.css` | The look, built only from the names in `tokens.css` |
| `main.js` | Theme switch, remembering the language picked in the RO / EN switch, menu highlight, copy email, the career line drawing itself, "show more" for jobs and products, opening the job row a link points at. The words on its buttons are written in the page, so each language brings its own |
| `shots/` | Pictures of my own products and of the shops I work on, shown on their portfolio cards |
| `404.html` | The "page not found" page GitHub Pages shows, in both languages |
| `CNAME` | Tells GitHub Pages the site lives at raresroca.com |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |
| `rares-roca-cv.pdf` | The CV behind the "Download CV" buttons |
| `og-image.png`, `og-image-ro.png` | The picture LinkedIn, WhatsApp, Slack and X show when the link is shared: one with English words for `/`, one with Romanian words for `/ro/` |
| `favicon.svg`, `favicon.ico` | The tab icon: the mark on a navy tile, as a drawing and as a picture for older browsers |
| `apple-touch-icon.png` | The phone home-screen icon |
| `site.webmanifest`, `icon-192.png`, `icon-512.png` | The name, colours and icons a phone uses when the site is added to its home screen |
| `brand/` | The mark as two drawings for use outside the site: one for paper, one for a navy background. The header draws the same mark itself |
| `fonts/` | The three typefaces, served from the site, cut from the Google Fonts files to Latin and Romanian letters, each with its licence. `rr-serif` is a cut copy of Adobe's Source Serif 4 under another name, because its licence reserves the name "Source" for the untouched font |
| `robots.txt`, `sitemap.xml` | Help Google find both pages |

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

- Text: edit `index.html` and the same place in `ro/index.html`. The two pages keep the same
  elements, links and pictures and differ only in words. Each names the other near its top (the
  `hreflang` lines) and in the RO / EN switch in the header.
- Romanian: the formal "dumneavoastră", never "tu"; ș and ț with a comma below, because the
  typefaces have no cedilla letters; a short word after a hyphen ("s-au", "site-uri") carries
  `&#8288;` right after the hyphen, so it never drops to the next line alone.
- Which language a visitor gets: the short script in the head of every page sends a visitor
  from `/` to `/ro/` when their device is set to Romanian, or when they picked RO in the switch
  before. It never sends on someone who picked EN, someone who came from another page of this
  site, or someone already on `/ro/` or on the not-found page. The pick is kept in the browser,
  next to the light or dark theme.
- A new CV: `rares-roca-cv.pdf` is an exact copy of the PDF printed from `cv.html` in the `cv`
  folder next to this repo. Print it there and copy it over under the same name.
- A new job: a row at the top of the career list, and a dot on the career line above it, under
  "Experience". The line runs from June 2015 at 0% to its last dot, "now", at 100%, which today stands
  for January 2027: 139 months. A dot sits at the months from June 2015 to the job's first month,
  divided by 139, as a percentage; its year and name carry the same number. When "now" moves to
  a later month, 139 grows and every dot moves with it. Height means nothing, so the line is flat.
- Colours, sizes, gaps: the names at the top of `tokens.css`, never a value written into
  `styles.css`. Every own product's picture sits on the same neutral plate; the `tile-` classes
  on the cards no longer change anything. The CV, the cover letter, the share picture and the
  LinkedIn banner in the `cv` folder load this `tokens.css` too, for their colours: after a colour
  change, print and draw them again, and never rename a colour without changing it there as well.
- Share pictures: one for each language, drawn from `og-image.html` and `og-image-ro.html` in the
  `cv/share` folder next to this repo, with headless Chrome. Both take their look from
  `og-image.css` in that folder. Each repeats the first screen: the mark, the headline, the four
  services. There is no photo of me on the site or in these pictures.
- Icons: `favicon.svg` is the drawing. `favicon.ico`, `apple-touch-icon.png` and the two
  `icon-` pictures are the same mark drawn dot by dot by a small script kept outside git.
- An outside script, font or picture: every page carries a list of allowed addresses (the
  `Content-Security-Policy` line near the top) that lets the browser load files from this site
  only. Add the new address there on every page, or the browser will refuse it. The short script
  in the page head is allowed by its fingerprint in that line; change the script and the
  fingerprint must be worked out again, the same on every page.
- After a change to `tokens.css`, `styles.css`, `main.js`, the share picture or an icon: set the
  `?v=` on its links in `index.html`, `ro/index.html` and `404.html` to that day's date (add a
  letter for a second change the same day), so browsers and link previews fetch the new file
  instead of a saved copy.
