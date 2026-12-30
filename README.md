# Greenwald Family Tree

Live site: https://maxgreenwald.github.io/greenwald-family-tree/

A static site, no build step. Open `index.html` in a browser.

- `data.js`: the family (people and who is whose parent/partner). This is the only file to edit when adding family.
- `sam-gerstein/`: a one-page account of Sam Gerstein, linked from his card.
- `family.js`: layout and relationship logic (no browser code, tested in Node).
- `atlas.js`: fan chart, places, timeline, artifacts, and summary data derived from `data.js`.
- `app.js`, `views.js`, `styles.css`: the interface, including Tree, Fan chart, Artifacts, Timeline, Places, and Summary.
- `npm test`: checks the data is intact and the layout has no overlaps.

Relationship labels are calculated from whoever is in focus. The home page starts at Max. `?root=` followed by a person id focuses someone else. `?tree=honey` is Eleanor Reeves and Murray Hoffman’s side. `?tree=jerry` is Gerald Greenwald and Gigi Gerstein’s side. `/honey/` and `/gigi-jerry/` open those same trees. Both can be printed or saved as a PDF from the browser.

Optional fields you can add to any person in `data.js` and the card will show them: `born`, `died`, `photo` (an image URL or a path like `photos/gerald.jpg`), `sources` (a list of source names, such as `MyHeritage family site`).
