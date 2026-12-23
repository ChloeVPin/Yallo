<img src="site/assets/icon-192.png" alt="Yallo" width="64">

# Yallo

Icons drawn the way you would draw them with a round-tipped pen: a few strokes on a 16-unit grid, nothing filled in. 332 icons in three weights.

[See them move](https://getyallo.vercel.app) · [Download the latest release](https://github.com/ChloeVPin/Yallo/releases/latest)

## Use an icon

Every icon is one small SVG in [`icons/`](icons). This is `icons/regular/trash.svg`:

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"
     fill="none" stroke="currentColor" stroke-width="1.15"
     stroke-linecap="round" stroke-linejoin="round">
  <title>Trash</title>
  <path d="M2 4.6H14 M3.4 4.7L4.1 11.6Q4.3 14 6.75 14H9.35Q11.75 14 11.95 11.6L12.6 4.7 M5.65 4.55V3.2Q5.65 1.55 7.55 1.55H8.45Q10.35 1.55 10.35 3.2V4.55 M8.05 7.4V11.05"/>
</svg>
```

- **Colour** comes from `currentColor`, so the icon matches the text around it.
- **Size** is `width` and `height`; the drawing scales from the 16-unit viewBox.
- **Weight** is `stroke-width`: Light 0.8, Regular 1.15, Bold 1.5.

There is no package yet. Copy the files you need, or take the zip from the latest release.

## Add an icon

The whole family lives in [`drawings.js`](site/drawings.js). Add one entry, then:

```sh
bun scripts/check.js   # path grammar, grid, bounds, names
```

[CONTRIBUTING.md](CONTRIBUTING.md) covers the drawing itself.

## Work on the site

The specimen is plain HTML, CSS, and JavaScript. Nothing to install, nothing to compile.

```sh
python3 -m http.server 4175 -d site   # then open http://localhost:4175
bun scripts/build.js         # rebuild icons/ and the zip from drawings.js
bun scripts/site.js          # assemble the published site in dist/
```

## License

[MIT](LICENSE.txt): use, change, and ship them, no credit needed. If you pass on the icon files, keep the licence with them.

The site is set in [Allo](https://allo.joshpuckett.me/) by Josh Puckett (SIL OFL 1.1, [`site/assets/allo`](site/assets/allo)).
