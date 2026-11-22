# Draw more Yallo icons

Add new icons to the Yallo family. The subjects are listed under "The icons to draw".

Work in `/Users/chloe/Documents/ChatGPT/Yallo!`.

## What Yallo is

Yallo is a free, open source family of original SVG icons, with a specimen site at https://getyallo.vercel.app. Every icon is a few pen strokes: centrelines on a 16 by 16 artboard, stroked with round caps and round joins. The download ships each drawing at three stroke weights: Light 0.8, Regular 1.15 and Bold 1.5. The site also draws each icon on screen stroke by stroke, and lets people change the weight continuously between 0.8 and 1.5.

`drawings.js` is the single source. The site, the pack build and the text files are all generated from it.

## Scope

- Add the new entries to `drawings.js`. That is the whole job.
- Do not change the existing entries: not their paths, names, categories, keywords or order.
- Do not edit `index.html`, `style.css`, `specimen.js`, `icons.js`, `site.json`, `vercel.json`, `static/` or the existing files in `scripts/`. Another agent wires the new icons into the site after you.
- Do not run `scripts/build.js` or `scripts/site.js`, and do not deploy.

Before drawing, read all of `drawings.js` and `icons.js`, and run `bun scripts/check.js` to see the current count in each category. The existing drawings are the style reference, and they outrank anything written below.

## The icons to draw

<!-- Chloe: list the subjects here before sending, grouped by category, in the order you want them. -->

- **Category:** Name, Name, Name

If a subject cannot be made to read at 16 px, replace it with another subject in the same category and say which one you swapped.

## Entry format

```js
["Name", "Category",
  "path",
  "keywords"],
```

- Insert each new entry after the last existing entry of its category, so the categories stay together. Keep the order given above.
- **Category** is exactly one of `Navigation`, `Actions`, `Files`, `People`, `Status`, `Media`, `Commerce`, `Studio`, `Objects` or `Nature`. The list is `iconCategories` in `icons.js`. Do not add a category; say so in your report if a subject fits none.
- **Name** is one or two plain words, 13 characters at most, with a capital on the first word only (`Pen nib`, `Sign out`). Letters and one space, nothing else. No name may repeat an existing one.
- **Keywords** are 2 to 6 lowercase words separated by single spaces: what a person would type to find this icon when they do not know its name (`Trash` has `delete remove bin rubbish`). Do not repeat a word from the name. Letters and digits only.
- **Path** rules:
  - Capital, absolute commands only: `M L H V C Q A Z`. No lowercase commands, no `S` or `T`.
  - One command letter per segment. Write `C… C…`, never one `C` followed by twelve numbers.
  - Every number sits on a 0.05 grid, with two decimals at most.
  - Each pen stroke is its own subpath starting with `M`. Use between 1 and 6 strokes. The family averages 2.3.
  - No fills, ever. A dot is a line 0.2 units long, as in Key: `M10.85 4.85H11.05`.

Three of the existing drawings, for the feel of the path data:

```js
["Search", "Navigation",
  "M11.9 6.7C11.9 9.65 9.85 11.9 6.8 11.9C3.75 11.9 1.7 9.85 1.7 6.8C1.7 3.65 3.9 1.7 6.95 1.7C9.95 1.7 11.9 3.65 11.9 6.7Z M10.4 10.55L12.8 13.1Q13.35 13.7 14.1 13.9",
  "find magnifier lookup glass"],
["Reply", "People",
  "M6.2 3.65L2.85 6.55Q1.7 7.55 2.85 8.55L6.2 11.4 M2.5 7.55H8.7C12.2 7.55 13.8 9.25 13.8 12.45",
  "respond answer back"],
["Tide", "Nature",
  "M1.7 9.85C5.35 9.85 5.4 6.9 7.4 4.95C8.9 3.5 10.85 3.35 12.15 4.4C8.8 4.8 9.55 9.65 14.3 9.65 M2.1 12.85C4.1 13.15 5.8 12.55 7 11.85C9.35 13.3 11.75 13.25 13.95 12.45",
  "wave sea ocean water"],
```

## How the family is drawn

- **Bends are drawn, not joined.** A corner is a real curve (`C` or `Q`) inside the path, so it keeps its shape at every weight. A box is a soft squircle, as in Sidebar and Envelope. Do not leave a sharp corner for the round join to soften, except where the object has a true point.
- **A round-tip pen made these.** They are tidy but not constructed: slightly uneven curves, circles that are not quite circles (Search), a lean where the object has one (Ribbon, Leaf).
- **Free ends finish with a small turn** where that is natural: the Search handle, the Terminal underscore, the Reply tail.
- **Open shapes are welcome.** A stroke may stop short of closing, as in Folder, Book and External link.
- **Leave detail out.** If a detail cannot survive at 16 px, it does not belong in the drawing.
- **Fill the artboard.** The drawing should measure 11 to 13 units on its longer side and sit centred by eye around (8, 8), matching its neighbours in size and visual weight.
- **Stay inside 1.5 to 14.5.** The line itself must not leave that range, so that Bold stays on the artboard. Control points may go outside it.
- **Leave room for Bold.** Keep at least 2.2 units between neighbouring centrelines that must stay separate, and make enclosed counters at least 3 units across. At Bold the stroke is 1.5 wide; nothing may clog.
- **Do not lean on thickness.** At Light the stroke is 0.8 wide, and the icon must still read as the same object.
- **Order the strokes as a person would draw them.** The site draws each icon in file order, from the first point of each subpath to its last. Put the main outline first and the details after, and start each stroke where a pen would land.
- **Original work only.** Do not copy, trace or adapt paths from any existing icon set.

## Check your work

1. Run `bun scripts/check.js`. It must print the new total, with each category up by the number you added to it, and `All drawings pass.` It checks the path grammar, the 0.05 grid, the bounds, the names, the categories and the keywords. It cannot judge the drawing.
2. Make a contact sheet at `scripts/sheet.html`. Load `../drawings.js` and `../icons.js`, and use `iconSVG(icon, weight, size)` on each item of `iconFamily`. Show every icon, in file order with its name: at 16, 24 and 32 px in Regular, and at 96 px in Light, Regular and Bold.
3. Open the sheet in a browser and look at it. Serve the project root with `python3 -m http.server 4175` if nothing is serving it, then open `http://localhost:4175/scripts/sheet.html`.
4. For each new icon, confirm all of these, and redraw until they hold:
   - It is recognisable at 16 px in Regular without its label.
   - At Bold, no two strokes touch that should not, and every counter stays open.
   - At Light, it still reads as the same object.
   - It sits at the same size and visual weight as the existing icons around it, and looks centred.
   - It could not be mistaken for another icon in the family.

## Report back

- The names as added, by category, with any swaps.
- A screenshot of the contact sheet.
- Any icon you are not satisfied with, and why.

If you cannot edit files, reply with the new entries in one code block in the format above.
