# Lolo

The portfolio of Leonie Manola Liechti: a magazine you can flip through, page by page. Plain HTML, CSS and JavaScript, nothing to install.

## Edit the content

Everything lives in `js/content.js`:

- `PROJECTS`: one page per project, with a summary and a PDF from `papers/`. The slide pictures are in `assets/img/projects/`.
- `VIDEOS`: put upright mp4 files in `assets/video/` and write the path in `file`. Until then the page says "coming soon".
- `SENTENCE`: the sentence on page 5.
- `DIVES`: the pictures you can go inside, in order, and the spot the camera flies to.
- `PAGES`: the text on every page. Odd numbers are left-hand pages, even numbers right-hand. Keep the total number even.
- `CARDS`: the small pages below the magazine.

After a change, raise the `?v=` number in `index.html` so visitors get the new files.

## Other files

- `js/flipbook.js`: turning and bending the pages
- `js/dive.js`: going inside the pictures
- `js/page.js`: the sliding name, the pencil box and the cards
- `css/style.css`: the design

## Preview

```bash
python3 -m http.server 4321
```

Then open http://localhost:4321.
