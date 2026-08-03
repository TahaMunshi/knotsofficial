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
generated as inline SVG, and the hero is a WebGL cloth shader drawing a
procedurally painted bandhani saree.

Two optional photographs override the generated art when present:

| Path | Used for |
| --- | --- |
| `media/hero-dupatta.{jpg,jpeg,png,webp}` | Hero background, distorted by the wind shader |
| `media/bride.{jpg,jpeg,png,webp}` | Portrait that floats through the Bride section |

Export these around 1200–2000px on the long edge. Larger files download slowly
for no visible gain; the page logs a console warning when a source is oversized.

## Layout

| File | Purpose |
| --- | --- |
| `index.html` | Markup |
| `styles.css` | All styling |
| `config.js` | Contact details |
| `textures.js` | Procedural saree, shared by the hero and elsewhere |
| `hero.js` | Hero cloth shader (WebGL) |
| `main.js` | Cursor, split-text, scroll effects, CTA wiring |
| `server.cjs` | Static file server |
