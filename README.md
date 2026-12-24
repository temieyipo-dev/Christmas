# For You, Always — Christmas website

A responsive, editorial-style Christmas keepsake for Mom and Dad.

## Files

- `index.html` — semantic page structure and letter content.
- `styles.css` — typography, layout, colour system, responsive design and motion.
- `script.js` — snowfall, modal interactions, toast feedback and original browser-generated bell-like music.

## Preview locally

1. Extract the ZIP.
2. Keep all three files in the same folder.
3. Open `index.html` in a modern browser.
4. Click **SOUND OFF** to enable the original browser-generated melody.
5. Click **A LETTER FOR MOM & DAD** to open the letter.

Google Fonts are loaded online, so an internet connection is needed for the selected Bodoni Moda and DM Sans fonts. The page still has fallback fonts if Google Fonts cannot load.

## Publish free with GitHub Pages

1. Create a public repository on https://github.com/.
2. Upload `index.html`, `styles.css`, and `script.js` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/(root)`, then save.
6. Wait for GitHub Pages to publish the website.
7. Copy the published URL and send it to your parents.

The URL will look like `https://yourusername.github.io/repository-name/`.

## Editing the message

Open `index.html` in Visual Studio Code. The main hero headline is in the `h1` element with ID `heroTitle`. The short introduction is in `.hero__message`. The full personal letter is inside `<article class="letter-card">`.

## Design and code notes

The design uses an editorial layout, oversized Bodoni Moda display typography, restrained DM Sans labels, warm paper tones, forest-green contrast, and a sculptural CSS ornament. The decorative branch artwork is inline SVG in the HTML. The ornament is built with layered CSS gradients, borders, shadows and pseudo-elements.

The page uses three separate files so structure, presentation and behaviour remain maintainable. CSS keyframes animate the ornament, sparkles and snow. JavaScript creates the snowflake elements, opens and closes the letter modal, and uses the Web Audio API to generate a short bell-like melody after a visitor clicks the sound control.
