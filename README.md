# Apps by Amol

You can see the site at https://amolkarnik.com.

A one-page site that lists my iPhone, iPad and Mac apps. It is plain HTML, CSS and JavaScript, with no framework and no build step.

## Run it locally

```bash
python3 -m http.server 8742 --bind 127.0.0.1
```

Then open http://localhost:8742.

## What is in this folder

- `index.html`: the whole page.
- `css/site.css`: the styles.
- `js/site.js`: the app rows and the screenshot viewer. Each app row will open a drawer with details when you click it. A thumbnail will open the viewer. Esc closes it, and the left and right arrow keys move between screenshots.
- `fonts/`: the web fonts and their license files.
- `img/icons/`: app icons at 256 and 512 px.
- `img/shots/`: two or three screenshots per app. iPhone screenshots are 720 px wide, with a 252 px wide thumbnail. Mac screenshots (Shipyard) are wider, and their list has the class `wide`.
- `img/badges/`: Apple's black, US English "Download on the App Store" and "Download on the Mac App Store" badges, unchanged, from Apple's marketing tools.
- `favicon.svg` and `.nojekyll` (GitHub Pages will serve the files as they are).

## Notes

- Shipyard and App Status are in their own section, "Tools I built for myself". They aren't in the App Store, so they have no badges or store links.
- The badges are shown at 40 px tall, the smallest size Apple allows on screen, with at least 10 px of clear space around them.
- The fonts (Newsreader and Inter) are in `fonts/`, so a visit will not send anything to Google. They are the Latin files that Google Fonts serves, with their OFL licenses. Characters outside Latin will use a system font.
- The content security policy in `index.html` allows scripts, styles, images and fonts from this site only. Inline scripts, inline styles and files from other sites will be blocked.
- The privacy and support links in each app's drawer point to each app's existing pages at `amolkarnik.github.io/<repo>/`.

## Copyright

The app icons and screenshots are © 2026 Amol Karnik. The App Store badges belong to Apple. The fonts have their own licenses in `fonts/`.
