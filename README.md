# Apps by Amol

A one-page site that lists my iPhone, iPad and Mac apps. It is plain HTML, CSS and JavaScript, with no framework and no build step.

## Run it locally

```bash
python3 -m http.server 8742 --bind 127.0.0.1
```

Then open http://localhost:8742.

## What is in this folder

- `index.html`: the whole page.
- `css/site.css`: the styles.
- `js/lightbox.js`: the screenshot viewer. It will open when you click a thumbnail. Esc closes it, and the left and right arrow keys move between screenshots.
- `img/icons/`: app icons at 256 and 512 px.
- `img/shots/`: three iPhone screenshots per app, each as a 720 px wide image and a 132 px wide thumbnail.
- `img/badges/`: Apple's black, US English "Download on the App Store" and "Download on the Mac App Store" badges, unchanged, from Apple's marketing tools.
- `favicon.svg` and `.nojekyll` (GitHub Pages will serve the files as they are).

## Notes

- The badges are shown at 40 px tall, the smallest size Apple allows on screen, with at least 10 px of clear space around them.
- The fonts (Space Grotesk and Inter) load from Google Fonts.
- The privacy and support links in the footer point to each app's existing pages at `amolkarnik.github.io/<repo>/`.
