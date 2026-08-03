# Knots Official

Landing page for Knots Official — handcrafted bandhani bridal wear.

Vanilla HTML, CSS and JavaScript. No build step, no framework, no runtime
dependencies.

## Running locally

```bash
node server.cjs
```

Then open <http://localhost:5173>.

The file must stay named `server.cjs` — a parent `package.json` sets
`"type": "module"`, which would otherwise make Node treat it as an ES module.

## Contact links

WhatsApp and Instagram CTAs read their values from `config.js`:

```js
window.KNOTS = {
  whatsapp: '910000000000',      // country code + number, digits only
  instagram: 'knots_official',   // handle, no leading @
  message: "..."                 // prefilled WhatsApp message
};
```

## Imagery

Most of the page ships with no image assets — the textile swatches are
generated as inline SVG, and the hero is an interactive golden line-art
peacock drawn on canvas: it assembles when the cursor rests at the centre
of the screen, turns to follow the cursor, and unravels into loose strands
toward the edges.

Photographic assets shipped in `media/`:

| Path | Used for |
| --- | --- |
| `media/fabric-*.png` | Craft cards and collection tiles |

Export these around 1200–2000px on the long edge. Larger files download slowly
for no visible gain; the page logs a console warning when a source is oversized.

## Layout

| File | Purpose |
| --- | --- |
| `index.html` | Markup |
| `styles.css` | All styling |
| `config.js` | Contact details |
| `textures.js` | Procedural saree textures |
| `hero.js` | Hero peacock line art (canvas) |
| `main.js` | Cursor, split-text, scroll effects, CTA wiring |
| `server.cjs` | Static file server |
