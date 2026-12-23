<img src="site/assets/icon-192.png" alt="Yallo" width="64">

# Yallo

332 free SVG icons drawn as pen strokes in three weights.

<p>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/icons-dark.svg">
    <img src="docs/icons-light.svg" alt="Twelve Yallo icons in a row. Cup, envelope, crescent and layers in Light; ember, camera, leaf and key in Regular; ribbon, compass, tide and search in Bold." width="648">
  </picture>
</p>

[See them move](https://getyallo.vercel.app) · [Download the latest release](https://github.com/ChloeVPin/Yallo/releases/latest)

## Use an icon

Pick one on [the site](https://getyallo.vercel.app/#collection) and press Copy SVG, or take a file from [`icons/`](icons) or the zip from the latest release. There is no package yet. This is `icons/regular/trash.svg` in a button:

```html
<button>
  <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"
       fill="none" stroke="currentColor" stroke-width="1.15"
       stroke-linecap="round" stroke-linejoin="round">
    <title>Trash</title>
    <path d="M2 4.6H14 M3.4 4.7L4.1 11.6Q4.3 14 6.75 14H9.35Q11.75 14 11.95 11.6L12.6 4.7 M5.65 4.55V3.2Q5.65 1.55 7.55 1.55H8.45Q10.35 1.55 10.35 3.2V4.55 M8.05 7.4V11.05"/>
  </svg>
  Delete
</button>
```

- **Beside text**, add `aria-hidden="true"` as above. Each file has a `<title>`, which a screen reader may otherwise read out as well as the text.
- **Colour** comes from `currentColor`, so the icon matches the text around it.
- **Size** is `width` and `height`.
- **Weight** is `stroke-width`: Light 0.8, Regular 1.15, Bold 1.5.

## Documentation

[Add an icon](CONTRIBUTING.md) · [Work on the site](CONTRIBUTING.md#work-on-the-site)

## License

[MIT](LICENSE.txt): use, change, and ship them, no credit needed. If you pass on the icon files, keep the licence with them.

The site is set in [Allo](https://allo.joshpuckett.me/) by Josh Puckett (SIL OFL 1.1, [`site/assets/allo`](site/assets/allo)).
