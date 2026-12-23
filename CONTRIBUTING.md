# Drawing for Yallo

New icons and better versions of existing ones are both welcome. Each icon is one entry in [`drawings.js`](site/drawings.js), and its files are built from that entry:

```js
["Name", "Category", "path", "keywords"]
```

The scripts run on [Bun](https://bun.sh).

## Before you draw

Read through `drawings.js` and open the [specimen](https://getyallo.vercel.app). The existing icons are the style guide. Where they disagree with anything written here, they win.

## How the family is drawn

**Bends are drawn, not joined.** A corner is a real curve in the path, so it keeps its shape at every weight. A box is a soft squircle, as in Sidebar and Envelope. Leave a sharp corner only where the object has a true point.

**A round-tipped pen made these.** They are tidy but not constructed. Curves are slightly uneven, the circle in Search is not quite a circle, and Ribbon and Leaf lean because the objects do.

**Free ends finish with a small turn** where that is natural. Look at the Search handle and the tail on Reply.

**Open shapes are fine.** A stroke may stop short of closing, as in Folder and Book.

**Leave detail out.** If it cannot survive at 16 px, it does not belong in the drawing.

**Order the strokes the way a person would draw them.** The site draws each icon stroke by stroke in file order. Put the main outline first and start each stroke where a pen would land.

## The numbers

| Rule | Value |
| ---- | ----- |
| Artboard | 16 by 16 units |
| Size of the drawing | 11 to 13 units on its longer side, centred by eye |
| Where the line may go | 1.5 to 14.5 on both axes |
| Coordinate grid | multiples of 0.05 |
| Strokes per icon | 1 to 6 |
| Gap between lines that must stay separate | at least 2.2 units |
| Enclosed spaces | at least 3 units across |
| Path commands | `M L H V C Q A Z`, capitals only, one command per segment |

Nothing is filled. A dot is a line 0.2 units long.

## Check your work

Run `bun scripts/check.js`, then look at the icon in the specimen at all three weights. It is ready when all of these are true:

- At 16 px in Regular you can name it without the label.
- At Bold no two lines touch that should stay apart, and every enclosed space is still open.
- At Light it is still the same object.
- It sits at the same size and visual weight as its neighbours.
- It cannot be mistaken for another icon in the family.

Then run `bun scripts/build.js` and commit what changes in `icons/` and `docs/`. A pull request fails its check if they do not match the drawings.

## Names, categories and keywords

A name is one or two plain words, 13 characters at most, with a capital on the first word only. The category must be one of the ten listed in `iconCategories` in [`icons.js`](site/icons.js). Keywords are 2 to 6 lowercase words that someone might type when they do not know the name.

## Work on the site

The site is plain HTML, CSS and JavaScript in [`site/`](site). There is nothing to install or compile.

```sh
python3 -m http.server 4175 -d site   # then open http://localhost:4175
bun scripts/build.js                  # rebuild icons/, the README strip and the zip
bun scripts/site.js                   # assemble the published site in dist/
```

## Original work only

Draw every path yourself. Do not copy, trace or adapt paths from another icon set. By contributing you agree that your drawing is released under the project's [MIT licence](LICENSE.txt).
