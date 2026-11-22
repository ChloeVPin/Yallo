<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/hero-dark.png">
    <img src="docs/hero-light.png" alt="Yallo! icons" width="100%">
  </picture>
</h1>

Yallo is a family of icons drawn the way you would draw them with a round-tipped pen. Each one is a few strokes on a 16-unit grid, with nothing filled in. They read at 16 px in a menu and hold up at poster size.

**[See them move](https://getyallo.vercel.app)** &nbsp;·&nbsp; **[Download the SVGs](yallo-icons.zip)** &nbsp;·&nbsp; [MIT licence](LICENSE.txt)

## The line

A corner in Yallo is a curve in the path. It is not a sharp point that the stroke rounds off. That is why an icon keeps its shape when the line gets thinner or heavier, and why the same drawing works at every weight.

| Weight  | Stroke | Folder |
| ------- | ------ | ------ |
| Light   | 0.8    | [`icons/light`](icons/light) |
| Regular | 1.15   | [`icons/regular`](icons/regular) |
| Bold    | 1.5    | [`icons/bold`](icons/bold) |

The three weights are presets. Any stroke between 0.8 and 1.5 is safe, and the [specimen site](https://getyallo.vercel.app/#workbench) lets you drag through all of them.

## Use an icon

Every icon is one small SVG file. This is `icons/regular/trash.svg`:

```html
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"
     fill="none" stroke="currentColor" stroke-width="1.15"
     stroke-linecap="round" stroke-linejoin="round">
  <title>Trash</title>
  <path d="M2 4.6H14 M3.4 4.7L4.1 11.6Q4.3 14 6.75 14H9.35Q11.75 14 11.95 11.6L12.6 4.7 M5.65 4.55V3.2Q5.65 1.55 7.55 1.55H8.45Q10.35 1.55 10.35 3.2V4.55 M8.05 7.4V11.05"/>
</svg>
```

Paste it into your markup and it behaves like text:

- **Colour** comes from `currentColor`, so the icon matches the text around it.
- **Size** is `width` and `height`. The drawing scales from the 16-unit viewBox.
- **Weight** is `stroke-width`. Set it on the SVG or from CSS.

There is no package to install yet. Copy the files you need, or take the whole [zip](yallo-icons.zip).

## The family

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/icons-dark.png">
  <img src="docs/icons-light.png" alt="Every Yallo icon at 24 px, grouped into Navigation, Actions, Files, People, Status, Media, Commerce, Studio, Objects and Nature" width="100%">
</picture>

The [icon index](https://getyallo.vercel.app/#collection) is searchable by name and by meaning. Typing `delete` finds Trash.

## Add an icon

The whole family lives in one file, [`drawings.js`](drawings.js). An icon is one entry: its name, its category, its path, and the words people might search for.

```js
["Trash", "Actions",
  "M2 4.6H14 M3.4 4.7L4.1 11.6Q4.3 14 6.75 14H9.35Q11.75 14 11.95 11.6L12.6 4.7 M5.65 4.55V3.2Q5.65 1.55 7.55 1.55H8.45Q10.35 1.55 10.35 3.2V4.55 M8.05 7.4V11.05",
  "delete remove bin rubbish"],
```

Add yours, then run the checker:

```sh
bun scripts/check.js
```

It tests the path grammar, the grid, the bounds and the names. It cannot tell you whether the drawing is any good. [CONTRIBUTING.md](CONTRIBUTING.md) covers that part.

## Work on the site

The specimen is plain HTML, CSS and JavaScript. Nothing to install and nothing to compile.

```sh
python3 -m http.server 4175     # then open http://localhost:4175
bun scripts/build.js            # rebuild icons/ and the zip from drawings.js
bun scripts/site.js             # assemble the published site in dist/
```

## Licence

The icons and the site code are released under the [MIT licence](LICENSE.txt). In plain words:

- Use them in anything, personal or commercial.
- Change them however you like.
- You do not need to credit Yallo in your product.
- If you pass on the icon files themselves, keep the licence file with them.

The site is typeset in [Allo](https://allo.joshpuckett.me/) by Josh Puckett. Allo is not part of Yallo and keeps its own licence, the SIL Open Font License 1.1, which you will find in [`assets/allo`](assets/allo).
